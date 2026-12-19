const app = require('./app');
const config = require('./config');
const { connectDB } = require('./config/db');

async function start() {
  config.assertEnv(); // fail fast if the environment is incomplete
  await connectDB();
  const port = config.port();
  app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
}

start().catch((err) => {
  console.error('Failed to start:', err.message);
  process.exit(1);
});
