import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 3306,
  database: process.env.DB_NAME || 'produtos_db',
  user: process.env.DB_USER || 'produtos_user',
  password: process.env.DB_PASSWORD || 'produtos_pass',
  charset: 'utf8mb4_unicode_ci',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

// Garante SET NAMES utf8mb4 em cada nova conexão do pool
pool.pool.on('connection', (conn) => {
  conn.query("SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci")
})

export default pool
