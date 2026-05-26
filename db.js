const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "blog_platform",
  password: "95355",
  port: 5432,
});

module.exports = pool;