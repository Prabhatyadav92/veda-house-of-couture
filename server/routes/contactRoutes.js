const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  submitContactMessage,
  getContactMessages,
  updateContactStatus,
  deleteContactMessage,
} = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many enquiries sent. Please try again shortly or reach us on WhatsApp.' },
});

router.post('/', contactLimiter, submitContactMessage);
router.get('/', protect, adminOnly, getContactMessages);
router.put('/:id/status', protect, adminOnly, updateContactStatus);
router.delete('/:id', protect, adminOnly, deleteContactMessage);

module.exports = router;
