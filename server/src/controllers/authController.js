const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { validateCredentials } = require('../utils/validators');

// Compared against when the email is unknown so both failures take similar time.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', config.bcryptRounds());

function signToken(userId) {
  return jwt.sign({}, config.jwtSecret(), {
    subject: String(userId),
    expiresIn: config.jwtExpiresIn(),
    algorithm: 'HS256',
  });
}

const register = asyncHandler(async (req, res) => {
  const { errors, value } = validateCredentials(req.body, { checkStrength: true });
  if (errors.length) throw new AppError(400, 'Validation failed', errors);

  const passwordHash = await bcrypt.hash(value.password, config.bcryptRounds());
  // A duplicate email raises Mongo error 11000, which the error handler maps to 409.
  const user = await User.create({ email: value.email, passwordHash });
  res.status(201).json({ token: signToken(user.id), user: { id: user.id, email: user.email } });
});

const login = asyncHandler(async (req, res) => {
  const { errors, value } = validateCredentials(req.body);
  if (errors.length) throw new AppError(400, 'Validation failed', errors);

  const user = await User.findOne({ email: value.email }).select('+passwordHash');
  const matches = await bcrypt.compare(value.password, user ? user.passwordHash : DUMMY_HASH);
  // Same message for unknown email and wrong password so attackers cannot probe for accounts.
  if (!user || !matches) throw new AppError(401, 'Invalid email or password');

  res.json({ token: signToken(user.id), user: { id: user.id, email: user.email } });
});

module.exports = { register, login };
