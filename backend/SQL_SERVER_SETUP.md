# SQL Server Setup Guide for Inventory Management System

This guide explains how to set up SQL Server for the inventory management system.

## Prerequisites

- SQL Server installed (SQL Server Express, Standard, or Enterprise)
- SQL Server Management Studio (SSMS) or any SQL editor
- Database user with CREATE TABLE permissions

## Setting Up the Database

### Option 1: Using SQL Server Management Studio (GUI)

1. **Open SQL Server Management Studio**
   - Connect to your SQL Server instance
   - Default for local: `ALI\SQLEXPRESS` or `(local)\SQLEXPRESS`

2. **Create a New Database**
   - Right-click on "Databases" → New Database
   - Database name: `inventory_db` (or your preferred name)
   - Click OK

3. **Create the Products Table**
   - Expand your new database
   - Right-click on "Tables" → New Table
   - Copy and paste the SQL from "Option 2" below

4. **Verify the Table**
   - Expand Tables under your database
   - You should see the `products` table

### Option 2: Using SQL Query (Recommended)

Run the following SQL query in your SQL Server instance:

```sql
-- Create database (if not exists)
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'inventory_db')
BEGIN
    CREATE DATABASE inventory_db;
END
GO

-- Use the database
USE inventory_db;
GO

-- Create products table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'dbo.products') AND type in (N'U'))
BEGIN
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

    -- Create indexes for better performance
    CREATE INDEX idx_category ON products(category);
    CREATE INDEX idx_sku ON products(sku);
    CREATE INDEX idx_createdAt ON products(createdAt DESC);
END
GO

-- Insert sample data (optional)
INSERT INTO products (name, category, type, brand, size, color, quantity, costPrice, sellingPrice, sku, season, notes, image)
VALUES
    ('Classic Cotton T-Shirt', 'Men', 'T-shirt', 'Urban Basics', 'M', 'Navy', 24, 12.00, 29.99, 'UB-TSH-001', 'All-season', 'Best seller item', ''),
    ('Slim Fit Jeans', 'Men', 'Jeans', 'Denim Co', '32', 'Blue', 3, 35.00, 79.99, 'DC-JNS-002', 'All-season', NULL, ''),
    ('Floral Summer Dress', 'Women', 'Dress', 'Bloom Fashion', 'S', 'Pink', 8, 28.00, 59.99, 'BF-DRS-003', 'Summer', NULL, ''),
    ('Kids Hoodie', 'Kids', 'Hoodie', 'Little Stars', 'M', 'Red', 0, 18.00, 39.99, 'LS-HOD-004', 'Winter', NULL, ''),
    ('Leather Belt', 'Accessories', 'Belt', 'Classic Leather', 'L', 'Brown', 15, 22.00, 49.99, 'CL-BLT-005', 'All-season', NULL, ''),
    ('Winter Wool Coat', 'Women', 'Coat', 'Elegance', 'M', 'Beige', 5, 85.00, 189.99, 'EL-COT-006', 'Winter', NULL, ''),
    ('Casual Shorts', 'Men', 'Shorts', 'Summer Vibes', 'L', 'Gray', 12, 15.00, 34.99, 'SV-SHR-007', 'Summer', NULL, ''),
    ('Silk Blouse', 'Women', 'Blouse', 'Chic Style', 'S', 'White', 2, 45.00, 99.99, 'CS-BLS-008', 'All-season', NULL, '');

GO

-- Verify
SELECT * FROM products;
GO
```

## Configuration

### Backend Configuration

Create a `.env` file in the `backend/` folder with your SQL Server connection details:

#### Option A: Windows Authentication (Recommended for Local Development)
```env
DB_SERVER=ALI\SQLEXPRESS
DB_NAME=inventory_db
DB_TRUSTED_CONNECTION=true
DB_ENCRYPT=false
NODE_ENV=development
PORT=5000
```

#### Option B: SQL Authentication (Username/Password)
```env
DB_SERVER=ALI\SQLEXPRESS
DB_NAME=inventory_db
DB_USER=sa
DB_PASSWORD=your_password_here
DB_ENCRYPT=false
NODE_ENV=development
PORT=5000
```

#### Option C: Different Server
```env
DB_SERVER=your_server_name_or_ip
DB_NAME=inventory_db
DB_USER=username
DB_PASSWORD=password
DB_ENCRYPT=true
DB_TRUSTED_CONNECTION=false
NODE_ENV=development
PORT=5000
```

### Finding Your SQL Server Name

1. **Open SQL Server Management Studio**
2. **In the "Connect to Server" dialog**, see the Server name
   - Local default: `ALI\SQLEXPRESS` or `(local)\SQLEXPRESS`
   - Network: `COMPUTER_NAME\INSTANCE_NAME`

3. **To verify connection**, run this in a Command Prompt:
   ```cmd
   sqlcmd -S ALI\SQLEXPRESS -E
   ```
   - If connected, you'll see `1>` prompt
   - Type `exit` to quit

## Testing the Connection

### Test 1: Verify Database Exists
```sql
SELECT name FROM sys.databases WHERE name = 'inventory_db';
```

### Test 2: Check Table Structure
```sql
EXEC sp_columns @table_name = 'products';
```

### Test 3: Count Records
```sql
SELECT COUNT(*) as product_count FROM products;
```

## Backend Installation

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This installs `mssql` and other required packages.

3. **Create `.env` file** with your SQL Server credentials (see Configuration section above)

4. **Test the connection:**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   ✅ Connected to SQL Server: { server: 'ALI\\SQLEXPRESS', database: 'inventory_db', ... }
   ✅ Inventory Management API Server
   📍 Running on http://localhost:5000
   ```

## Troubleshooting

### Connection Issues

**Error: "Failed to create connection pool"**
- ✅ Check SQL Server is running: `Services` app → SQL Server
- ✅ Verify server name is correct (use SSMS to confirm)
- ✅ Check database name is spelled correctly
- ✅ Verify Windows Authentication or credentials are correct

**Error: "Failed to create a new connection"**
- ✅ Ensure `mssql` package is installed: `npm install mssql`
- ✅ Check `.env` file is in `backend/` folder
- ✅ Verify database exists: Run query in SSMS

**Error: "Connection timeout"**
- ✅ Check firewall allows SQL Server (port 1433 by default)
- ✅ Verify network connectivity
- ✅ Increase timeout in `.env`: Add `DB_CONNECTION_TIMEOUT=60000`

### Table Issues

**Error: "Products table does not exist"**
- ✅ Run the CREATE TABLE script above in SSMS
- ✅ Verify you're in the correct database: `USE inventory_db;`

**Error: "Violation of UNIQUE KEY constraint on SKU"**
- ✅ SKU must be unique - each product needs a unique SKU value
- ✅ Check existing products: `SELECT sku FROM products;`

### Query Execution Issues

**Error: "Timeout expired"**
- ✅ Increase request timeout in `backend/db.js`:
  ```javascript
  requestTimeout: 60000, // 60 seconds instead of 30
  ```

**Error: "Incorrect syntax near '@'"**
- ✅ SQL Server uses `@parameter` not `?` like SQLite
- ✅ Verify all routes use parameterized queries

## Verifying Setup Works

### Test 1: Health Check
```bash
curl http://localhost:5000/api/health
```
Expected response:
```json
{"status":"ok","timestamp":"2024-...","environment":"development"}
```

### Test 2: Get All Products
```bash
curl http://localhost:5000/api/products
```
Expected response: Array of products

### Test 3: Create a Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "category": "Men",
    "type": "T-shirt",
    "brand": "Test Brand",
    "size": "M",
    "color": "Black",
    "quantity": 10,
    "costPrice": 10,
    "sellingPrice": 25,
    "season": "All-season"
  }'
```

### Test 4: Get Dashboard Stats
```bash
curl http://localhost:5000/api/analytics/stats
```

## Next Steps

1. ✅ Database and table created
2. ✅ Backend `.env` configured
3. ✅ `npm install` in backend folder
4. ✅ Backend running: `npm run dev`
5. **Start frontend**: `npm run dev` (in root)
6. **Open**: `http://localhost:8080`
7. **Test**: Add/edit/delete products from the UI

## Advanced: Connection Pooling

The backend uses connection pooling by default. To adjust pool settings, edit `backend/db.js`:

```javascript
connectionTimeout: 30000,  // How long to wait for connection
requestTimeout: 30000,     // How long to wait for query
pool: {
  min: 0,
  max: 10,                 // Max connections in pool
}
```

## Advanced: Encryption and TLS

For production environments:

```env
DB_ENCRYPT=true
DB_TRUST_SERVER_CERT=true  # Only if self-signed certificate
```

## FAQ

**Q: Where is my SQL Server database stored?**
- Files are typically in: `C:\Program Files\Microsoft SQL Server\...`

**Q: How do I backup my database?**
- Right-click database in SSMS → Tasks → Back Up

**Q: Can I use SQL Server Express?**
- Yes! It's free and works perfectly for development

**Q: How do I reset the database?**
```sql
DROP TABLE products;
-- Then run CREATE TABLE script above
```

**Q: Can I use a remote SQL Server?**
- Yes, set `DB_SERVER=remote_server_ip_or_domain`
- Ensure network access and firewall rules allow it

---

**That's it!** Your SQL Server is now configured and ready to use with the inventory management system.
