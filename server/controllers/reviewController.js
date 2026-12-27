const Review = require('../models/Review');
const Product = require('../models/Product');

const getProductReviews = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const reviews = await Review.find({ product: productId })
      .sort({ createdAt: -1 })
      .lean();

    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
      if (breakdown[r.rating] !== undefined) breakdown[r.rating] += 1;
    });

    res.json({ reviews, breakdown, total: reviews.length });
  } catch (error) {
    next(error);
  }
};

const createReview = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { name, email, rating, comment } = req.body;

    if (!name || !email || !rating || !comment) {
      return res.status(400).json({ message: 'All review fields are required.' });
    }

    const numRating = Number(rating);
    if (Number.isNaN(numRating) || numRating < 1 || numRating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await Review.findOne({ product: productId, email: normalizedEmail });
    if (existing) {
      return res.status(409).json({
        message: 'You have already submitted a review for this piece with this email.',
      });
    }

    const review = await Review.create({
      product: productId,
      name: name.trim(),
      email: normalizedEmail,
      rating: numRating,
      comment: comment.trim(),
    });

    const updatedProduct = await Product.findById(productId).select('averageRating reviewCount');

    res.status(201).json({
      review,
      averageRating: updatedProduct.averageRating,
      reviewCount: updatedProduct.reviewCount,
    });
  } catch (error) {
    next(error);
  }
};

const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find()
      .populate('product', 'name slug images')
      .sort({ createdAt: -1 })
      .lean();
    res.json({ reviews });
  } catch (error) {
    next(error);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findOneAndDelete({ _id: req.params.id });
    if (!review) {
      return res.status(404).json({ message: 'Review not found.' });
    }
    res.json({ message: 'Review deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProductReviews,
  createReview,
  getAllReviews,
  deleteReview,
};
