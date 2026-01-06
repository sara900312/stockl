const sql = require('mssql');
require('dotenv').config();

// SQL Server connection configuration
const sqlConfig = {
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_NAME || 'stock',
  user: process.env.DB_USER || 'lewis',
  password: process.env.DB_PASSWORD || 'StrongPassword123',
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: true,
    enableArithAbort: true
  },
  connectionTimeout: parseInt(process.env.DB_CONNECTION_TIMEOUT || '30000'),
  requestTimeout: parseInt(process.env.DB_REQUEST_TIMEOUT || '30000'),
};

// Create connection pool
const poolPromise = sql.connect(sqlConfig)
  .then(pool => {
    console.log('✅ Connected to SQL Server:', {
      server: sqlConfig.server,
      database: sqlConfig.database,
      user: sqlConfig.user,
      authentication: 'SQL Server Authentication'
    });
    return pool;
  })
  .catch(err => {
    console.error('❌ Database Connection Failed:', err.message);
    console.error('Config:', {
      server: sqlConfig.server,
      database: sqlConfig.database,
      user: sqlConfig.user,
      authentication: 'SQL Server Authentication'
    });
    console.error('\nTroubleshooting:');
    console.error('1. Verify SQL Server is running');
    console.error('2. Check .env file has correct credentials');
    console.error('3. Ensure user "lewis" exists with password "StrongPassword123"');
    console.error('4. Verify "stock" database exists');
    console.error('5. Ensure TCP/IP protocol is enabled on port 1433');
    process.exit(1);
  });

// Helper function to execute a query
const query = async (queryString, inputs = {}) => {
  try {
    const pool = await poolPromise;
    const request = pool.request();

    // Add input parameters
    for (const [key, value] of Object.entries(inputs)) {
      request.input(key, value);
    }

    const result = await request.query(queryString);
    return result;
  } catch (err) {
    console.error('Query Error:', err.message);
    throw err;
  }
};

// Helper function to execute a query and get all rows
const getAll = async (queryString, inputs = {}) => {
  const result = await query(queryString, inputs);
  return result.recordset || [];
};

// Helper function to get a single row
const getOne = async (queryString, inputs = {}) => {
  const result = await query(queryString, inputs);
  return result.recordset?.[0] || null;
};

// Helper function to run an insert/update/delete and get affected rows
const runQuery = async (queryString, inputs = {}) => {
  const result = await query(queryString, inputs);
  return {
    affectedRows: result.rowsAffected?.[0] || 0,
    lastId: result.recordset?.[0]?.id,
    recordset: result.recordset
  };
};

// Close connection on app shutdown
process.on('SIGINT', async () => {
  try {
    const pool = await poolPromise;
    await pool.close();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (err) {
    console.error('Error closing connection:', err);
    process.exit(1);
  }
});

module.exports = {
  sql,
  poolPromise,
  query,
  getAll,
  getOne,
  runQuery
};
