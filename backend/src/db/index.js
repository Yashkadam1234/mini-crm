const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
});

// Test connection
pool.connect()
  .then(() => console.log("🟢 PostgreSQL connected successfully"))
  .catch((err) => console.error("🔴 DB connection error:", err));

module.exports = pool;