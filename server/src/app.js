const express = require('express');
const helmet = require('helmet');
const config = require('./config');
const authRoutes = require('./routes/auth');
const applicationRoutes = require('./routes/applications');
const { authLimiter, apiLimiter } = require('./middleware/rateLimit');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// The app is built here but never started or connected here.
// server.js (local) and api/index.js (Vercel) handle that, so tests can import it safely.
const app = express();

app.set('trust proxy', config.trustProxy());
app.use(helmet());
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/applications', apiLimiter, applicationRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
