const express = require('express');
const requireAuth = require('../middleware/auth');
const AppError = require('../utils/AppError');
const controller = require('../controllers/applicationController');

const router = express.Router();
router.use(requireAuth);

// Reject malformed ids early so they never reach the database layer.
router.param('id', (req, res, next, id) =>
  /^[a-f\d]{24}$/i.test(id) ? next() : next(new AppError(400, 'Invalid id'))
);

router.get('/stats', controller.stats); // must be declared before /:id
router.route('/').get(controller.list).post(controller.create);
router.route('/:id').get(controller.getOne).patch(controller.update).delete(controller.remove);

module.exports = router;
