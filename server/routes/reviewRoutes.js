const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  getProductReviews,
  createReview,
  getAllReviews,
  deleteReview,
} = require('../controllers/reviewController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

const reviewLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many review submissions. Please wait a few minutes.' },
});

router.get('/admin/all', protect, adminOnly, getAllReviews);
router.get('/:productId', getProductReviews);
router.post('/:productId', reviewLimiter, createReview);
router.delete('/:id', protect, adminOnly, deleteReview);

module.exports = router;
