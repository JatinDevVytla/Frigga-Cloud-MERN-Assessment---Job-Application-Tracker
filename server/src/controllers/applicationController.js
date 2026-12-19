const mongoose = require('mongoose');
const Application = require('../models/Application');
const { STAGES, MODES } = require('../constants');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { validateApplication } = require('../utils/validators');
const { escapeRegex, clampInt } = require('../utils/text');

// Every lookup includes the owner. A record that belongs to someone else is
// reported as 404, so its existence is not revealed (prevents IDOR).
const owned = (req) => ({ _id: req.params.id, user: req.user.id });

function enumFilter(value, allowed, name) {
  if (typeof value !== 'string' || !allowed.includes(value)) {
    throw new AppError(400, `Invalid ${name}`);
  }
  return value;
}

const list = asyncHandler(async (req, res) => {
  const { stage, mode, q } = req.query;
  const page = clampInt(req.query.page, 1, 1, 10000);
  const limit = clampInt(req.query.limit, 20, 1, 100);

  const filter = { user: req.user.id };
  if (stage !== undefined) filter.stage = enumFilter(stage, STAGES, 'stage');
  if (mode !== undefined) filter.mode = enumFilter(mode, MODES, 'mode');
  if (q !== undefined) {
    if (typeof q !== 'string') throw new AppError(400, 'Invalid search text');
    const text = q.trim().slice(0, 100);
    if (text) filter.company = { $regex: escapeRegex(text), $options: 'i' };
  }

  const [items, total] = await Promise.all([
    Application.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Application.countDocuments(filter),
  ]);
  res.json({ items, page, limit, total });
});

const stats = asyncHandler(async (req, res) => {
  // aggregate() does not cast strings to ObjectId like find() does, so convert by hand.
  const rows = await Application.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(req.user.id) } },
    { $group: { _id: '$stage', count: { $sum: 1 } } },
  ]);
  const counts = Object.fromEntries(STAGES.map((s) => [s, 0]));
  let total = 0;
  rows.forEach((row) => {
    counts[row._id] = row.count;
    total += row.count;
  });
  res.json({ total, counts });
});

const getOne = asyncHandler(async (req, res) => {
  const application = await Application.findOne(owned(req));
  if (!application) throw new AppError(404, 'Application not found');
  res.json(application);
});

const create = asyncHandler(async (req, res) => {
  const { errors, value } = validateApplication(req.body);
  if (errors.length) throw new AppError(400, 'Validation failed', errors);
  // The owner always comes from the verified token, never from the request body.
  const application = await Application.create({ ...value, user: req.user.id });
  res.status(201).json(application);
});

const update = asyncHandler(async (req, res) => {
  const { errors, value } = validateApplication(req.body, { partial: true });
  if (errors.length) throw new AppError(400, 'Validation failed', errors);
  if (Object.keys(value).length === 0) throw new AppError(400, 'No valid fields to update');

  const application = await Application.findOneAndUpdate(
    owned(req),
    { $set: value },
    { new: true, runValidators: true }
  );
  if (!application) throw new AppError(404, 'Application not found');
  res.json(application);
});

const remove = asyncHandler(async (req, res) => {
  const application = await Application.findOneAndDelete(owned(req));
  if (!application) throw new AppError(404, 'Application not found');
  res.status(204).end();
});

module.exports = { list, stats, getOne, create, update, remove };
