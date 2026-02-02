const logger = require('../config/logger');

function errorHandler(err, req, res, next) {
  // Log error with details
  logger.error('Error occurred', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    ip: req.ip
  });

  // Don't expose internal error details in production
  const isProduction = process.env.NODE_ENV === 'production';

  // prisma errors
  if (err.code === 'P2002') {
    return res.status(409).json({ 
      error: 'A record with this value already exists' 
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({ 
      error: 'Record not found' 
    });
  }

  // joi validation errors (handled by validation middleware now)
  if (err.isJoi) {
    return res.status(400).json({ 
      error: 'Validation failed',
      details: isProduction ? undefined : err.details
    });
  }

  // jwt errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ 
      error: 'Invalid authentication token' 
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ 
      error: 'Authentication token has expired' 
    });
  }

  // CORS errors
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({
      error: 'Access forbidden'
    });
  }

  // default error - don't expose internal details in production
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: isProduction ? 'An error occurred' : (err.message || 'Something went wrong'),
    ...(isProduction ? {} : { stack: err.stack })
  });
}

module.exports = { errorHandler };
