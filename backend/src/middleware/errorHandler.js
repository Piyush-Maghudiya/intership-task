/**
 * Global Express Error Handling Middleware.
 * Catches all errors passed next(err) and formats them into a clean JSON response.
 */
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Log unexpected server errors (500) for internal tracking, but send clean JSON responses to client
  if (err.statusCode === 500) {
    console.error('ERROR 💥:', err);
  }

  // Handle Mongoose cast errors (e.g. invalid ObjectId format)
  if (err.name === 'CastError') {
    return res.status(400).json({
      status: 'fail',
      message: `Invalid ${err.path}: ${err.value}.`,
    });
  }

  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((el) => el.message);
    return res.status(400).json({
      status: 'fail',
      message: `Invalid input data. ${errors.join('. ')}`,
    });
  }

  // Send the error response
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
