import { pool } from '../db/database.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const runMigration = async () => {
  try {
    const filePath = path.join(
      __dirname,
      '../db/migerations/001_init.sql',
    );

    const sql = fs.readFileSync(filePath, 'utf8');

    await pool.query(sql);

    console.log('Migration completed');

    process.exit(0);
  } catch (error) {
    console.error('Migration failed', error);

    process.exit(1);
  }
};

runMigration();