# Quick Start: SQL Server Setup (5 Steps)

## Prerequisites
- SQL Server installed (local: `ALI\SQLEXPRESS`)
- SQL Server Management Studio (SSMS)
- Node.js 16+

---

## Step 1️⃣: Create Database & Table (in SSMS)

**Open SQL Server Management Studio → New Query → Copy & Run:**

```sql
-- Create Database
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'inventory_db')
    CREATE DATABASE inventory_db;
GO

-- Create Table
USE inventory_db;
GO

IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'dbo.products'))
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
    
    CREATE INDEX idx_category ON products(category);
    CREATE INDEX idx_sku ON products(sku);
    CREATE INDEX idx_createdAt ON products(createdAt DESC);
END
GO
```

**Expected Result**: ✅ Database and table created

---

## Step 2️⃣: Create `backend/.env` File

**Create file: `backend/.env`**

```env
# SQL Server Connection
DB_SERVER=ALI\SQLEXPRESS
DB_NAME=inventory_db
DB_TRUSTED_CONNECTION=true
DB_ENCRYPT=false

# Server Settings
PORT=5000
NODE_ENV=development
```

**Or if using username/password:**

```env
DB_SERVER=ALI\SQLEXPRESS
DB_NAME=inventory_db
DB_USER=sa
DB_PASSWORD=your_password_here
DB_ENCRYPT=false

PORT=5000
NODE_ENV=development
```

---

## Step 3️⃣: Install Dependencies

```bash
cd backend
npm install
cd ..
```

**Expected Result**: ✅ `node_modules` folder created in backend

---

## Step 4️⃣: Load Sample Data (Optional)

```bash
cd backend
npm run db:init
```

**Expected Result**:
```
✅ Products table already exists
✅ Database initialization complete!
📊 Total products in database: 8
```

---

## Step 5️⃣: Start Both Frontend & Backend

**Terminal 1:**
```bash
npm run dev
```
- Frontend runs on: `http://localhost:8080`

**Terminal 2:**
```bash
npm run dev:backend
```
- Backend runs on: `http://localhost:5000`

**Or single command (if you have concurrently):**
```bash
npm run dev:full
```

---

## ✅ Verification

### Check Backend is Connected
```bash
curl http://localhost:5000/api/health
```

**Should return:**
```json
{"status":"ok","timestamp":"2024-...","environment":"development"}
```

### Check Products from Backend
```bash
curl http://localhost:5000/api/products
```

**Should return**: Array of products

### Check Frontend
1. Open `http://localhost:8080`
2. Go to **Dashboard**
3. Should show product stats
4. Go to **Products**
5. Should list all products

---

## 🚀 Test CRUD Operations

### Create Product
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
    "costPrice": 15,
    "sellingPrice": 35,
    "season": "All-season"
  }'
```

### View Product in SSMS
```sql
SELECT * FROM products WHERE name = 'Test Product';
```

### Edit from Frontend
1. Go to Products page
2. Click edit on any product
3. Change quantity/price
4. Save
5. Check in SSMS - should update immediately

### Delete from Frontend
1. Go to Products page
2. Click delete on a product
3. Confirm deletion
4. Check in SSMS - should be deleted

---

## ⚠️ Troubleshooting

### Backend won't start: "Failed to create connection pool"

**Fix:**
1. Check SQL Server is running
2. Verify `.env` file exists in `backend/` folder
3. Check server name: Open SSMS to confirm (e.g., `ALI\SQLEXPRESS`)

### Frontend shows "Failed to fetch products"

**Fix:**
1. Check backend is running: `npm run dev:backend`
2. Check console for error: `curl http://localhost:5000/api/health`
3. Verify CORS is configured in backend

### Products don't save from UI

**Fix:**
1. Check Network tab (F12) in browser
2. Look for POST request to `/api/products`
3. Check response status and error message
4. Verify backend console shows the query

### Database not found

**Fix:**
1. Open SSMS and verify `inventory_db` exists
2. Run the CREATE DATABASE script again
3. Check `.env` has correct database name

---

## 📚 Additional Resources

- Full setup: `backend/SQL_SERVER_SETUP.md`
- Migration details: `MIGRATION_TO_SQL_SERVER.md`
- API documentation: `backend/API.md`

---

## ✨ You're Done!

Your system is now fully set up with SQL Server. All CRUD operations are working! 🎉

**Next steps:**
- Customize products as needed
- Add more features (authentication, etc.)
- Deploy when ready
