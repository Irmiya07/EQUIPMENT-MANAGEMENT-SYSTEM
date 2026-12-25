import 'dotenv/config';

const missing = ['MONGO_URI', 'JWT_SECRET', 'CLIENT_URL'].filter((k) => !process.env[k]);
if (missing.length) {
  console.error(`Configuration error. Missing in backend/.env: ${missing.join(', ')}`);
  process.exit(1);
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  clientUrl: process.env.CLIENT_URL,
};