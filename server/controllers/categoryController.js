const Category = require('../models/Category');
const Product = require('../models/Product');

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1, name: 1 }).lean();
    res.json({ categories });
  } catch (error) {
    next(error);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const { name, description, image, displayOrder } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Category name is required.' });
    }
    const slug = slugify(req.body.slug || name);
    const category = await Category.create({
      name: name.trim(),
      slug,
      description: description || '',
      image: image || '',
      displayOrder: Number(displayOrder) || 0,
    });
    res.status(201).json({ category });
  } catch (error) {
    next(error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const { name, description, image, displayOrder } = req.body;
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found.' });
    }

    const oldSlug = category.slug;
    if (name) {
      category.name = name.trim();
      category.slug = slugify(req.body.slug || name);
    }
    if (description !== undefined) category.description = description;
    if (image !== undefined) category.image = image;
    if (displayOrder !== undefined) category.displayOrder = Number(displayOrder);

    await category.save();

    if (oldSlug !== category.slug) {
      await Product.updateMany({ category: category._id }, { categorySlug: category.slug });
    }

    res.json({ category });
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const productCount = await Product.countDocuments({ category: req.params.id });
    if (productCount > 0) {
      return res.status(400).json({
        message: `Cannot delete category with ${productCount} assigned product(s). Reassign or delete those products first.`,
      });
    }

    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Category not found.' });
    }
    res.json({ message: 'Category deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
