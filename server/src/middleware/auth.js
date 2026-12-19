const jwt = require('jsonwebtoken');
const config = require('../config');
const AppError = require('../utils/AppError');

module.exports = function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) return next(new AppError(401, 'Authentication required'));
  try {
    // Pinning the algorithm blocks "alg: none" and algorithm confusion attacks.
    const payload = jwt.verify(token, config.jwtSecret(), { algorithms: ['HS256'] });
    req.user = { id: payload.sub };
    return next();
  } catch {
    return next(new AppError(401, 'Invalid or expired token'));
  }
};
