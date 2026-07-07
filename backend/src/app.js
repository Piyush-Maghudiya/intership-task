const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middleware/errorHandler');
const AppError = require('./utils/appError');

const app = express();

// 1) GLOBAL MIDDLEWARES
// Enable CORS for all origins (or you can restrict to frontend URL)
app.use(cors());

// Body parser, reading data from body into req.body
app.use(express.json());

// 2) ROUTES
app.use('/api/products', productRoutes);

// Catch-all route for undefined API endpoints
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// 3) GLOBAL ERROR HANDLING MIDDLEWARE
app.use(errorHandler);

module.exports = app;
