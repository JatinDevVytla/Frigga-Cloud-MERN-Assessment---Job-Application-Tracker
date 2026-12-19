const rateLimit = require('express-rate-limit');
const config = require('../config');

const base = {
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => config.isTest(),
  handler: (req, res) =>
    res.status(429).json({ error: { message: 'Too many requests. Try again later.' } }),
};

// Strict limit on login and register to slow down password guessing.
const authLimiter = rateLimit({ ...base, windowMs: 15 * 60 * 1000, limit: 20 });
const apiLimiter = rateLimit({ ...base, windowMs: 15 * 60 * 1000, limit: 600 });

module.exports = { authLimiter, apiLimiter };
