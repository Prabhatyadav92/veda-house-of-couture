const SiteSettings = require('../models/SiteSettings');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Review = require('../models/Review');
const ContactMessage = require('../models/ContactMessage');
const Newsletter = require('../models/Newsletter');

const getSiteSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne({ key: 'main' }).lean();
    if (!settings) {
      settings = await SiteSettings.create({ key: 'main' });
    }
    res.json({ settings });
  } catch (error) {
    next(error);
  }
};

const updateSiteSettings = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    delete updates._id;
    delete updates.key;

    const settings = await SiteSettings.findOneAndUpdate(
      { key: 'main' },
      { $set: updates },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ settings });
  } catch (error) {
    next(error);
  }
};

const getAdminDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProducts,
      totalCategories,
      pendingEnquiries,
      totalReviews,
      totalSubscribers,
      recentReviews,
      recentEnquiries,
    ] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      ContactMessage.countDocuments({ status: 'new' }),
      Review.countDocuments(),
      Newsletter.countDocuments(),
      Review.find().populate('product', 'name slug').sort({ createdAt: -1 }).limit(5).lean(),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    res.json({
      stats: {
        totalProducts,
        totalCategories,
        pendingEnquiries,
        totalReviews,
        totalSubscribers,
      },
      recentReviews,
      recentEnquiries,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSiteSettings,
  updateSiteSettings,
  getAdminDashboardStats,
};
