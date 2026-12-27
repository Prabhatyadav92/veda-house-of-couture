const express = require('express');
const {
  getSiteSettings,
  updateSiteSettings,
  getAdminDashboardStats,
} = require('../controllers/settingsController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getSiteSettings);
router.put('/', protect, adminOnly, updateSiteSettings);
router.get('/admin/stats', protect, adminOnly, getAdminDashboardStats);

module.exports = router;
