import mysql2 from 'mysql2';
import dotenv from 'dotenv';

dotenv.config(); 

const pool = mysql2.createPool({
  host: 'localhost',
  user: 'root',
  password: process.env.DB_PASSWORD,
  port: 3306,
  database: 'db_mysql',
});

export default pool;

