// Vercel serverless entry. All /api/* requests are rewritten to this function.
const app = require('../server/src/app');
const config = require('../server/src/config');
const { connectDB } = require('../server/src/config/db');

module.exports = async (req, res) => {
  try {
    config.assertEnv();
    await connectDB();
  } catch (err) {
    console.error('Startup error:', err.message);
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ error: { message: 'Service unavailable' } }));
  }
  return app(req, res);
};
