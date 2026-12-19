require('dotenv').config();

function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

// Values are read lazily so tests can set the environment before first use.
const config = {
  isProd: () => process.env.NODE_ENV === 'production',
  isTest: () => process.env.NODE_ENV === 'test',
  mongoUri: () => requireEnv('MONGODB_URI'),
  jwtSecret: () => {
    const secret = requireEnv('JWT_SECRET');
    if (secret.length < 32) throw new Error('JWT_SECRET must be at least 32 characters');
    return secret;
  },
  jwtExpiresIn: () => process.env.JWT_EXPIRES_IN || '7d',
  port: () => Number(process.env.PORT) || 5000,
  trustProxy: () => {
    const fallback = process.env.NODE_ENV === 'production' ? 1 : 0;
    const value = Number.parseInt(process.env.TRUST_PROXY, 10);
    return Number.isNaN(value) ? fallback : value;
  },
  // Low cost in tests keeps the suite fast. 12 is a sensible production value.
  bcryptRounds: () => (process.env.NODE_ENV === 'test' ? 4 : 12),
  assertEnv: () => {
    config.mongoUri();
    config.jwtSecret();
  },
};

module.exports = config;
