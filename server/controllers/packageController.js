const Package = require('../models/Package');

const getPackages = async (req, res) => {
  try {
    const { keyword, type, minPrice, maxPrice, sort, page = 1, limit = 10 } = req.query;
    let query = {};
    if (keyword) query.$text = { $search: keyword };
    if (type) query.type = type;
    if (minPrice || maxPrice) {
      query['price.solo'] = {};
      if (minPrice) query['price.solo'].$gte = Number(minPrice);
      if (maxPrice) query['price.solo'].$lte = Number(maxPrice);
    }
    query.isActive = true;

    let sortObj = { createdAt: -1 };
    if (sort === 'price_asc') sortObj = { 'price.solo': 1 };
    if (sort === 'price_desc') sortObj = { 'price.solo': -1 };
    if (sort === 'rating') sortObj = { rating: -1 };

    const count = await Package.countDocuments(query);
    const packages = await Package.find(query)
      .sort(sortObj)
      .limit(Number(limit))
      .skip(limit * (page - 1));

    res.json({ packages, page, pages: Math.ceil(count / limit), total: count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPackageBySlug = async (req, res) => {
  try {
    const pkg = await Package.findOne({ slug: req.params.slug }).populate('reviews');
    if (!pkg) return res.status(404).json({ message: 'Package not found' });
    res.json(pkg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFeaturedPackages = async (req, res) => {
  try {
    const packages = await Package.find({ isActive: true }).sort({ rating: -1 }).limit(6);
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPackages, getPackageBySlug, getFeaturedPackages };
