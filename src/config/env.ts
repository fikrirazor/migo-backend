import dotenv from 'dotenv';

dotenv.config();

const {
  NODE_ENV,
  PORT,
  DATABASE_URL,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  BCRYPT_SALT_ROUNDS
} = process.env;

if (!PORT) {
  throw new Error('PORT environment variable is required');
}

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is required');
}

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}

export const env = {
  node_env: NODE_ENV || 'development',
  port: parseInt(PORT, 10),
  database_url: DATABASE_URL,
  jwt_secret: JWT_SECRET,
  jwt_expires_in: JWT_EXPIRES_IN || '7d',
  bcrypt_salt_rounds: parseInt(BCRYPT_SALT_ROUNDS || '12', 10)
};