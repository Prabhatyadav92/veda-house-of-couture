const Newsletter = require('../models/Newsletter');

const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const normalized = email.toLowerCase().trim();
    const existing = await Newsletter.findOne({ email: normalized });
    if (existing) {
      return res.status(200).json({
        message: 'You are already subscribed to VEDARA Private Notes.',
        alreadySubscribed: true,
      });
    }

    await Newsletter.create({ email: normalized });
    res.status(201).json({
      message: 'Welcome to VEDARA. You will receive our seasonal lookbooks and private previews.',
    });
  } catch (error) {
    next(error);
  }
};

const getSubscribers = async (req, res, next) => {
  try {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 }).lean();
    res.json({ subscribers });
  } catch (error) {
    next(error);
  }
};

const deleteSubscriber = async (req, res, next) => {
  try {
    const deleted = await Newsletter.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Subscriber not found.' });
    }
    res.json({ message: 'Subscriber removed.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  subscribeNewsletter,
  getSubscribers,
  deleteSubscriber,
};
