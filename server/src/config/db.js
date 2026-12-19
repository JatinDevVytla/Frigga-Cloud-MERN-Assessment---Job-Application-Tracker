const mongoose = require('mongoose');
const config = require('./index');

// Serverless functions can be reused between requests. Caching the connection
// promise avoids opening a new connection on every invocation.
const cache = global.__mongooseCache || (global.__mongooseCache = { promise: null });

async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!cache.promise) {
    cache.promise = mongoose
      .connect(config.mongoUri(), { serverSelectionTimeoutMS: 5000, maxPoolSize: 10 })
      .catch((err) => {
        cache.promise = null; // allow a retry on the next request
        throw err;
      });
  }
  await cache.promise;
  return mongoose.connection;
}

module.exports = { connectDB };
