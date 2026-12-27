const express = require('express');
const rateLimit = require('express-rate-limit');
const { loginAdmin, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'Too many login attempts. Please try again later.' },
});

router.post('/login', loginLimiter, loginAdmin);
router.get('/me', protect, getMe);

module.exports = router;
