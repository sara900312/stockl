const sql = require('mssql');
require('dotenv').config();

// SQL Server connection configuration from environment variables
const config = {
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_NAME || 'stock',
  user: process.env.DB_USER || 'lewis',
  password: process.env.DB_PASSWORD || 'StrongPassword123',
  port: 1433,
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true' ? true : false,
    trustServerCertificate: true,
    enableArithAbort: true
  },
  connectionTimeout: parseInt(process.env.DB_CONNECTION_TIMEOUT || '30000'),
  requestTimeout: parseInt(process.env.DB_REQUEST_TIMEOUT || '30000')
};

async function testConnection() {
  try {
    console.log('\n📊 Testing SQL Server Connection');
    console.log('================================\n');
    console.log('Connection Configuration:');
    console.log(`  Server: ${config.server}`);
    console.log(`  Database: ${config.database}`);
    console.log(`  Port: ${config.port}`);
    console.log(`  User: ${config.user}`);
    console.log(`  Authentication: SQL Server Authentication\n`);

    const pool = await sql.connect(config);
    console.log('✅ CONNECTED SUCCESSFULLY TO SQL SERVER!\n');

    // Test query
    console.log('Testing query: SELECT TOP 1 * FROM products\n');
    const result = await pool.request().query('SELECT TOP 1 * FROM products');

    if (result.recordset && result.recordset.length > 0) {
      console.log('✅ Test query successful!');
      console.log('\nSample Product Record:');
      console.log(JSON.stringify(result.recordset[0], null, 2));
      console.log('\n');

      // Verify columns
      const columns = Object.keys(result.recordset[0]);
      console.log('Database Columns Found:');
      columns.forEach(col => console.log(`  ✓ ${col}`));
    } else {
      console.log('⚠️  No products found in the table');
      console.log('   The table exists but contains no data\n');
    }

    // Get table info
    console.log('\n📋 Table Schema Information:');
    const schemaResult = await pool.request().query(`
      SELECT 
        COLUMN_NAME,
        DATA_TYPE,
        IS_NULLABLE,
        COLUMN_DEFAULT
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_NAME = 'products'
      ORDER BY ORDINAL_POSITION
    `);

    if (schemaResult.recordset && schemaResult.recordset.length > 0) {
      console.log('\nColumn Details:');
      schemaResult.recordset.forEach(col => {
        const nullable = col.IS_NULLABLE === 'YES' ? '(optional)' : '(required)';
        console.log(`  ✓ ${col.COLUMN_NAME}: ${col.DATA_TYPE} ${nullable}`);
      });
    }

    await pool.close();
    console.log('\n✅ Database connection closed');
    console.log('✅ All connection tests passed!\n');
    console.log('🎉 Backend is ready to connect to the database!\n');
    process.exit(0);
  } catch (err) {
    console.error('\n❌ CONNECTION TEST FAILED:');
    console.error(`Error: ${err.message}\n`);
    console.error('Troubleshooting Steps:');
    console.error('1. Ensure SQL Server is running');
    console.error('2. Verify server name: ' + config.server);
    console.error('3. Verify database "' + config.database + '" exists');
    console.error('4. Verify user "' + config.user + '" exists with correct password');
    console.error('5. Confirm TCP/IP protocol is enabled in SQL Server Configuration Manager');
    console.error('6. Check .env file has correct credentials\n');
    console.error('Configuration Used:');
    console.error(`  Server: ${config.server}`);
    console.error(`  Database: ${config.database}`);
    console.error(`  User: ${config.user}`);
    console.error('');
    process.exit(1);
  }
}

testConnection();
