import fs from "fs";
import path from "path";
import { pool } from "../config/db/database.config";

const runMigration = async () => {
  try {
    const filePath = path.join(
      __dirname,
      "../db/migerations/001_init.sql"
    );

    const sql = fs.readFileSync(filePath, "utf8");

    await pool.query(sql);

    console.log("Migration completed");

    process.exit(0);
  } catch (error) {
    console.error("Migration failed", error);

    process.exit(1);
  }
};

runMigration();