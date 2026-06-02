const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.warn('WARNING: DATABASE_URL not set. DB client will not be available until configured.');
  module.exports = {
    query: () => Promise.reject(new Error('DATABASE_URL not configured')),
    pool: null,
  };
} else {
  const pool = new Pool({ connectionString });
  module.exports = {
    query: (text, params) => pool.query(text, params),
    pool,
  };
}
