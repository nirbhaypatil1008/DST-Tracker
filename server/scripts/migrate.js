const fs = require('fs');
const path = require('path');
const { pool } = require('../src/db');

async function runMigrations() {
  const migrationsDir = path.resolve(__dirname, '..', 'migrations');
  if (!fs.existsSync(migrationsDir)) {
    console.warn('No migrations directory found, skipping migrations.');
    return;
  }

  const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith('.sql')).sort();

  for (const file of files) {
    const filePath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(filePath, 'utf8');
    console.log(`Running migration: ${file}`);
    try {
      await pool.query(sql);
      console.log(`OK: ${file}`);
    } catch (err) {
      console.error(`Failed migration ${file}:`, err.message || err);
      process.exit(1);
    }
  }

  console.log('Migrations complete.');
  process.exit(0);
}

runMigrations().catch(err => {
  console.error('Migration runner failed:', err);
  process.exit(1);
});
