const rateLimit = require('express-rate-limit');

// General API rate limiter (15 minutes window, 100 requests)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many requests from this IP, please try again after 15 minutes.',
  },
});

// Stricter file upload rate limiter (1 hour window, 20 requests)
const uploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Upload limit reached (20 uploads per hour). Please try again later.',
  },
});

module.exports = { apiLimiter, uploadLimiter };
