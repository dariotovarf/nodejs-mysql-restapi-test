import mysql2 from 'mysql2';
import dotenv from 'dotenv';

dotenv.config(); 

const pool = mysql2.createPool({
  host: process.env.MYSQLHOST,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  port: process.env.MYSQLPORT,
  database: process.env.MYSQLDATABASE,
});


export default pool;

