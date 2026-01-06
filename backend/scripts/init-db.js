/**
 * Database Initialization Script for SQL Server
 * 
 * This script creates the products table and inserts sample data.
 * 
 * Note: The database should be created manually in SQL Server first.
 * See SQL_SERVER_SETUP.md for detailed instructions.
 * 
 * Usage:
 *   npm run db:init
 */

const { poolPromise } = require('../db');
require('dotenv').config();

const initializeDatabase = async () => {
  try {
    console.log('📊 SQL Server Database Initialization');
    console.log('=====================================\n');

    const pool = await poolPromise;

    // Check if table exists
    const checkTable = await pool.request().query(`
      SELECT TABLE_NAME 
      FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_NAME = 'products'
    `);

    if (checkTable.recordset && checkTable.recordset.length > 0) {
      console.log('✅ Products table already exists');
      
      // Count existing records
      const countResult = await pool.request().query('SELECT COUNT(*) as count FROM products');
      console.log(`   Found ${countResult.recordset[0].count} products\n`);
      
      return;
    }

    console.log('📝 Creating products table...');

    // Create table
    await pool.request().query(`
      CREATE TABLE products (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(255) NOT NULL,
        category NVARCHAR(255) NOT NULL,
        type NVARCHAR(255) NOT NULL,
        brand NVARCHAR(255) NOT NULL,
        size NVARCHAR(50),
        color NVARCHAR(50),
        quantity INT DEFAULT 0,
        costPrice DECIMAL(18,2),
        sellingPrice DECIMAL(18,2),
        sku NVARCHAR(100) UNIQUE,
        season NVARCHAR(50),
        notes NVARCHAR(MAX),
        image NVARCHAR(MAX),
        createdAt DATETIME DEFAULT GETDATE(),
        updatedAt DATETIME DEFAULT GETDATE()
      );
    `);

    console.log('✅ Products table created\n');

    // Create indexes
    console.log('📑 Creating indexes...');
    await pool.request().query('CREATE INDEX idx_category ON products(category)');
    await pool.request().query('CREATE INDEX idx_sku ON products(sku)');
    await pool.request().query('CREATE INDEX idx_createdAt ON products(createdAt DESC)');
    console.log('✅ Indexes created\n');

    // Insert sample data
    console.log('📥 Inserting sample data...');

    const sampleData = [
      {
        name: 'Classic Cotton T-Shirt',
        category: 'Men',
        type: 'T-shirt',
        brand: 'Urban Basics',
        size: 'M',
        color: 'Navy',
        quantity: 24,
        costPrice: 12.00,
        sellingPrice: 29.99,
        sku: 'UB-TSH-001',
        season: 'All-season',
        notes: 'Best seller item',
        image: ''
      },
      {
        name: 'Slim Fit Jeans',
        category: 'Men',
        type: 'Jeans',
        brand: 'Denim Co',
        size: '32',
        color: 'Blue',
        quantity: 3,
        costPrice: 35.00,
        sellingPrice: 79.99,
        sku: 'DC-JNS-002',
        season: 'All-season',
        notes: null,
        image: ''
      },
      {
        name: 'Floral Summer Dress',
        category: 'Women',
        type: 'Dress',
        brand: 'Bloom Fashion',
        size: 'S',
        color: 'Pink',
        quantity: 8,
        costPrice: 28.00,
        sellingPrice: 59.99,
        sku: 'BF-DRS-003',
        season: 'Summer',
        notes: null,
        image: ''
      },
      {
        name: 'Kids Hoodie',
        category: 'Kids',
        type: 'Hoodie',
        brand: 'Little Stars',
        size: 'M',
        color: 'Red',
        quantity: 0,
        costPrice: 18.00,
        sellingPrice: 39.99,
        sku: 'LS-HOD-004',
        season: 'Winter',
        notes: null,
        image: ''
      },
      {
        name: 'Leather Belt',
        category: 'Accessories',
        type: 'Belt',
        brand: 'Classic Leather',
        size: 'L',
        color: 'Brown',
        quantity: 15,
        costPrice: 22.00,
        sellingPrice: 49.99,
        sku: 'CL-BLT-005',
        season: 'All-season',
        notes: null,
        image: ''
      },
      {
        name: 'Winter Wool Coat',
        category: 'Women',
        type: 'Coat',
        brand: 'Elegance',
        size: 'M',
        color: 'Beige',
        quantity: 5,
        costPrice: 85.00,
        sellingPrice: 189.99,
        sku: 'EL-COT-006',
        season: 'Winter',
        notes: null,
        image: ''
      },
      {
        name: 'Casual Shorts',
        category: 'Men',
        type: 'Shorts',
        brand: 'Summer Vibes',
        size: 'L',
        color: 'Gray',
        quantity: 12,
        costPrice: 15.00,
        sellingPrice: 34.99,
        sku: 'SV-SHR-007',
        season: 'Summer',
        notes: null,
        image: ''
      },
      {
        name: 'Silk Blouse',
        category: 'Women',
        type: 'Blouse',
        brand: 'Chic Style',
        size: 'S',
        color: 'White',
        quantity: 2,
        costPrice: 45.00,
        sellingPrice: 99.99,
        sku: 'CS-BLS-008',
        season: 'All-season',
        notes: null,
        image: ''
      }
    ];

    for (const product of sampleData) {
      try {
        const request = pool.request();
        request.input('name', product.name);
        request.input('category', product.category);
        request.input('type', product.type);
        request.input('brand', product.brand);
        request.input('size', product.size);
        request.input('color', product.color);
        request.input('quantity', product.quantity);
        request.input('costPrice', product.costPrice);
        request.input('sellingPrice', product.sellingPrice);
        request.input('sku', product.sku);
        request.input('season', product.season);
        request.input('notes', product.notes);
        request.input('image', product.image);

        await request.query(`
          INSERT INTO products 
            (name, category, type, brand, size, color, quantity, 
             costPrice, sellingPrice, sku, season, notes, image)
          VALUES 
            (@name, @category, @type, @brand, @size, @color, @quantity,
             @costPrice, @sellingPrice, @sku, @season, @notes, @image)
        `);

        console.log(`   ✅ Inserted: ${product.name}`);
      } catch (error) {
        if (error.message.includes('UNIQUE KEY constraint')) {
          console.log(`   ⚠️  SKU already exists: ${product.sku}`);
        } else {
          console.error(`   ❌ Error inserting ${product.name}:`, error.message);
        }
      }
    }

    console.log('\n✅ Database initialization complete!\n');

    // Verify
    const countResult = await pool.request().query('SELECT COUNT(*) as count FROM products');
    console.log(`📊 Total products in database: ${countResult.recordset[0].count}\n`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    console.error('\nTroubleshooting:');
    console.error('1. Ensure SQL Server is running');
    console.error('2. Check .env file has correct connection details');
    console.error('3. Verify the database exists in SQL Server');
    console.error('4. Check user has CREATE TABLE permissions');
    console.error('\nSee backend/SQL_SERVER_SETUP.md for detailed setup instructions');
    process.exit(1);
  }
};

// Run initialization
initializeDatabase();
