const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Review = require('../models/Review');
const {
  isCloudinaryConfigured,
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} = require('../config/cloudinary');

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getProducts = async (req, res, next) => {
  try {
    const {
      category,
      search,
      minPrice,
      maxPrice,
      sizes,
      colors,
      minRating,
      isFeatured,
      isTrending,
      isNewArrival,
      isBestseller,
      sort = 'newest',
      page = 1,
      limit = 24,
    } = req.query;

    const filter = {};

    if (category && category !== 'all') {
      filter.categorySlug = category.toLowerCase().trim();
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: regex },
        { description: regex },
        { fabricDetails: regex },
        { categorySlug: regex },
      ];
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      const priceFilter = {};
      if (minPrice !== undefined && minPrice !== '') priceFilter.$gte = Number(minPrice);
      if (maxPrice !== undefined && maxPrice !== '') priceFilter.$lte = Number(maxPrice);
      if (Object.keys(priceFilter).length > 0) {
        filter.price = priceFilter;
      }
    }

    if (sizes) {
      const sizeList = sizes.split(',').map((s) => s.trim()).filter(Boolean);
      if (sizeList.length > 0) {
        filter.sizes = { $in: sizeList };
      }
    }

    if (colors) {
      const colorList = colors.split(',').map((c) => new RegExp(`^${c.trim()}$`, 'i')).filter(Boolean);
      if (colorList.length > 0) {
        filter['colors.name'] = { $in: colorList };
      }
    }

    if (minRating !== undefined && minRating !== '') {
      filter.averageRating = { $gte: Number(minRating) };
    }

    if (isFeatured === 'true') filter.isFeatured = true;
    if (isTrending === 'true') filter.isTrending = true;
    if (isNewArrival === 'true') filter.isNewArrival = true;
    if (isBestseller === 'true') filter.isBestseller = true;

    let sortOption = { createdAt: -1 };
    if (sort === 'price-asc') sortOption = { price: 1 };
    else if (sort === 'price-desc') sortOption = { price: -1 };
    else if (sort === 'rating') sortOption = { averageRating: -1, reviewCount: -1 };
    else if (sort === 'newest') sortOption = { isNewArrival: -1, createdAt: -1 };

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 24));
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('category', 'name slug')
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      products,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { slug: id.toLowerCase() };

    const product = await Product.findOne(query).populate('category', 'name slug').lean();
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const relatedProducts = await Product.find({
      category: product.category?._id || product.category,
      _id: { $ne: product._id },
    })
      .populate('category', 'name slug')
      .limit(4)
      .lean();

    res.json({ product, relatedProducts });
  } catch (error) {
    next(error);
  }
};

const uploadProductImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No image files provided.' });
    }

    if (!isCloudinaryConfigured) {
      return res.status(400).json({
        message: 'Cloudinary is not configured. Please add Cloudinary keys in server/.env or paste image URLs directly.',
      });
    }

    const uploads = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(file.buffer, 'vedara/products'))
    );

    res.status(201).json({ images: uploads });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      description,
      fabricDetails,
      careInstructions,
      sizingNotes,
      category,
      price,
      discountPrice,
      images,
      sizes,
      colors,
      isFeatured,
      isTrending,
      isNewArrival,
      isBestseller,
      inStock,
    } = req.body;

    const categoryDoc = await Category.findById(category);
    if (!categoryDoc) {
      return res.status(400).json({ message: 'Valid category is required.' });
    }

    let baseSlug = slugify(name);
    let uniqueSlug = baseSlug;
    let counter = 1;
    while (await Product.exists({ slug: uniqueSlug })) {
      uniqueSlug = `${baseSlug}-${counter++}`;
    }

    let uploadedImages = Array.isArray(images) ? images : [];
    if (req.files && req.files.length > 0 && isCloudinaryConfigured) {
      const cloudImages = await Promise.all(
        req.files.map((file) => uploadBufferToCloudinary(file.buffer, 'vedara/products'))
      );
      uploadedImages = [...uploadedImages, ...cloudImages];
    }

    const product = await Product.create({
      name,
      slug: uniqueSlug,
      description,
      fabricDetails,
      careInstructions,
      sizingNotes,
      category: categoryDoc._id,
      categorySlug: categoryDoc.slug,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : null,
      images: uploadedImages,
      sizes: Array.isArray(sizes) && sizes.length ? sizes : ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: Array.isArray(colors) ? colors : [],
      isFeatured: Boolean(isFeatured),
      isTrending: Boolean(isTrending),
      isNewArrival: Boolean(isNewArrival),
      isBestseller: Boolean(isBestseller),
      inStock: inStock !== undefined ? Boolean(inStock) : true,
    });

    const populated = await Product.findById(product._id).populate('category', 'name slug');
    res.status(201).json({ product: populated });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const updates = { ...req.body };

    if (updates.category) {
      const categoryDoc = await Category.findById(updates.category);
      if (!categoryDoc) {
        return res.status(400).json({ message: 'Invalid category.' });
      }
      updates.categorySlug = categoryDoc.slug;
    }

    if (updates.price !== undefined) updates.price = Number(updates.price);
    if (updates.discountPrice !== undefined) {
      updates.discountPrice = updates.discountPrice ? Number(updates.discountPrice) : null;
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).populate('category', 'name slug');

    res.json({ product: updated });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    if (product.images && product.images.length > 0) {
      await Promise.all(
        product.images
          .filter((img) => img.publicId)
          .map((img) => deleteFromCloudinary(img.publicId))
      );
    }

    await Review.deleteMany({ product: product._id });
    await Product.findByIdAndDelete(product._id);

    res.json({ message: 'Product deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  uploadProductImages,
  createProduct,
  updateProduct,
  deleteProduct,
};
