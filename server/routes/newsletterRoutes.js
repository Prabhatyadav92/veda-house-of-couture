const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  subscribeNewsletter,
  getSubscribers,
  deleteSubscriber,
} = require('../controllers/newsletterController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

const newsletterLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: { message: 'Too many requests. Please try again later.' },
});

router.post('/', newsletterLimiter, subscribeNewsletter);
router.get('/', protect, adminOnly, getSubscribers);
router.delete('/:id', protect, adminOnly, deleteSubscriber);

module.exports = router;
