const mysql = require('mysql2/promise');

/**
 * Singleton MySQL connection pool, cached on globalThis
 * to survive across serverless invocations and avoid
 * creating a new pool per request.
 */
function getPool() {
  if (!globalThis.__mealmindPool) {
    globalThis.__mealmindPool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'mealmind',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 10000,
    });
  }
  return globalThis.__mealmindPool;
}

/**
 * Execute a parameterized query and return [rows, fields].
 */
async function query(sql, params = []) {
  const pool = getPool();
  return pool.execute(sql, params);
}

/**
 * Get a connection from the pool for transactions.
 */
async function getConnection() {
  const pool = getPool();
  return pool.getConnection();
}

module.exports = { getPool, query, getConnection };
