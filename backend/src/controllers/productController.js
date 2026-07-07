const Product = require('../models/Product');
const AppError = require('../utils/appError');

/**
 * @desc    Fetch all products
 * @route   GET /api/products
 * @access  Public
 */
exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    
    res.status(200).json({
      status: 'success',
      results: products.length,
      data: {
        products,
      },
    });
  } catch (error) {
    next(new AppError('Could not fetch products. Please try again later.', 500));
  }
};
