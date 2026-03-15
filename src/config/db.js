import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD, 
  port: process.env.DB_PORT,
});

pool.connect()
  .then(() => console.log('Connected to Postgres'))
  .catch(err => console.error('Connection error:', err));

export default pool;