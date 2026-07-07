const express = require('express');
const productController = require('../controllers/productController');

const router = express.Router();

// Define route for fetching all products
router.get('/', productController.getProducts);

module.exports = router;
