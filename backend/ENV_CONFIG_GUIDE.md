# Backend Environment Configuration Guide

## ✅ Configuration Updated

All backend files have been updated to use the correct SQL Server credentials and read from environment variables.

---

## Updated Files

### 1. backend/.env
**Location:** `backend/.env`

**Content:**
```env
# SQL Server Connection Configuration
DB_SERVER=localhost
DB_NAME=stock
DB_USER=lewis
DB_PASSWORD=StrongPassword123

# Database Options
DB_ENCRYPT=false
DB_CONNECTION_TIMEOUT=30000
DB_REQUEST_TIMEOUT=30000

# Server Settings
PORT=5000
NODE_ENV=development
```

**Variables:**
- `DB_SERVER` - SQL Server hostname/IP (localhost)
- `DB_NAME` - Database name (stock)
- `DB_USER` - Database user (lewis)
- `DB_PASSWORD` - User password
- `DB_ENCRYPT` - Encryption flag (false for local testing)
- `DB_CONNECTION_TIMEOUT` - Connection timeout in ms (30000)
- `DB_REQUEST_TIMEOUT` - Request timeout in ms (30000)
- `PORT` - Backend server port (5000)
- `NODE_ENV` - Environment mode (development)

---

### 2. backend/db.js
**Updated Configuration:**

The file now reads all environment variables properly:

```javascript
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
```

**Features:**
- ✅ Reads all variables from .env
- ✅ Provides sensible fallback defaults
- ✅ Parses timeouts as integers
- ✅ Handles encrypt flag properly
- ✅ Uses SQL Server Authentication (user + password)

---

### 3. backend/test-connection.js
**Updated to use environment variables:**

```javascript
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
```

**Features:**
- ✅ Uses same configuration as db.js
- ✅ Comprehensive error messages
- ✅ Troubleshooting guide on failure
- ✅ Displays connection success message
- ✅ Shows database schema information

---

## Quick Start

### Step 1: Verify .env File
```bash
cat backend/.env
```

**Expected output:**
```
DB_SERVER=localhost
DB_NAME=stock
DB_USER=lewis
DB_PASSWORD=StrongPassword123
...
```

### Step 2: Test Database Connection
```bash
cd backend
node test-connection.js
```

**Expected output:**
```
📊 Testing SQL Server Connection
================================

Connection Configuration:
  Server: localhost
  Database: stock
  Port: 1433
  User: lewis
  Authentication: SQL Server Authentication

✅ CONNECTED SUCCESSFULLY TO SQL SERVER!

Testing query: SELECT TOP 1 * FROM products

✅ Test query successful!

Sample Product Record:
{
  id: "...",
  name: "...",
  ...
}

📋 Table Schema Information:

Column Details:
  ✓ id: uniqueidentifier (required)
  ✓ name: nvarchar (required)
  ...

✅ Database connection closed
✅ All connection tests passed!

🎉 Backend is ready to connect to the database!
```

### Step 3: Start Backend Server
```bash
npm run dev
```

**Expected output:**
```
✅ Connected to SQL Server: {
  server: 'localhost',
  database: 'stock',
  user: 'lewis',
  authentication: 'SQL Server Authentication'
}

✅ Inventory Management API Server
📍 Running on http://localhost:5000
🌍 CORS enabled for:
   - http://localhost:8080 (Frontend)
   - http://localhost:5173 (Vite)
   ...
```

### Step 4: Test API Endpoint
```bash
curl http://localhost:5000/api/health
```

**Expected response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-20T10:00:00.000Z",
  "environment": "development"
}
```

### Step 5: Test Database Connection via API
```bash
curl http://localhost:5000/api/test-connection
```

**Expected response:**
```json
{
  "status": "connected",
  "message": "✅ Successfully connected to SQL Server (stock database)",
  "database": "stock",
  "server": "localhost",
  "sampleRecord": { ... },
  "recordCount": 1
}
```

---

## Troubleshooting

### ❌ Error: "Connection Failed"

**Check 1: SQL Server Running**
```powershell
# Windows
Get-Service MSSQL* | Select Name, Status

# Or use Services app
services.msc
```

**Check 2: SQL Server User Exists**
- Open SQL Server Management Studio
- Go to: Security → Logins
- Verify user "lewis" exists
- Right-click → Properties → check password

**Check 3: Database Exists**
- In SQL Server Management Studio
- Verify "stock" database exists
- Verify "lewis" user has access

**Check 4: TCP/IP Enabled**
- Open: SQL Server Configuration Manager
- Go to: Protocols for SQLEXPRESS
- Right-click TCP/IP → Enable
- Restart SQL Server

**Check 5: Port 1433 Open**
```bash
netstat -an | find "1433"  # Windows
# Or
ss -tuln | grep 1433  # Linux
```

### ❌ Error: "Login Failed for user 'lewis'"

**Solution:**
1. Verify password is correct: `StrongPassword123`
2. Verify user exists in SQL Server
3. Check user permissions:
   - Should have `db_owner` role on `stock` database
   - Should have `Public` server role

### ❌ Error: "Cannot open database 'stock'"

**Solution:**
1. Verify database name is exactly: `stock` (case-sensitive)
2. Verify database exists in SQL Server
3. Verify user "lewis" has access to database:
   - Right-click database → Properties
   - Check "lewis" user has appropriate permissions

### ❌ Error: "Network or instance-specific error"

**Solution:**
1. Verify server address: should be `localhost`
2. Verify port: should be `1433`
3. Check firewall allows SQL Server connections
4. Restart SQL Server service

---

## Environment Variables Reference

| Variable | Default | Description | Example |
|----------|---------|-------------|---------|
| `DB_SERVER` | localhost | SQL Server hostname | localhost |
| `DB_NAME` | stock | Database name | stock |
| `DB_USER` | lewis | Database user | lewis |
| `DB_PASSWORD` | StrongPassword123 | User password | StrongPassword123 |
| `DB_ENCRYPT` | false | Use encryption | false |
| `DB_CONNECTION_TIMEOUT` | 30000 | Connection timeout (ms) | 30000 |
| `DB_REQUEST_TIMEOUT` | 30000 | Request timeout (ms) | 30000 |
| `PORT` | 5000 | Server port | 5000 |
| `NODE_ENV` | development | Environment | development |

---

## SQL Server Requirements

### Credentials
- **Server:** localhost (or 127.0.0.1)
- **Port:** 1433 (default)
- **User:** lewis
- **Password:** StrongPassword123
- **Database:** stock

### User Permissions
The `lewis` user must have:
- ✅ Login to SQL Server
- ✅ Access to `stock` database
- ✅ `db_owner` role (or equivalent permissions for CRUD operations)
- ✅ Permission to create/read/update/delete tables

### Database Structure
The `stock` database must have:
- ✅ `products` table with columns:
  - id (uniqueidentifier)
  - name, category, type, brand, size, color (nvarchar)
  - quantity (int)
  - cost_price, selling_price (decimal)
  - sku, season, notes, image (nvarchar, optional)
  - createdAt, updatedAt (datetime2)

---

## Configuration Flow

```
┌─────────────────────────────────────┐
│  backend/.env                       │
│  (Environment Variables)            │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│  require('dotenv').config()         │
│  (Loads .env variables)             │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│  backend/db.js                      │
│  const sqlConfig = {                │
│    server: process.env.DB_SERVER    │
│    database: process.env.DB_NAME    │
│    user: process.env.DB_USER        │
│    password: process.env.DB_PASSWORD│
│    ...                              │
│  }                                  │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│  sql.connect(sqlConfig)             │
│  (Connects to SQL Server)           │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│  SQL Server (localhost:1433)        │
│  Database: stock                    │
│  User: lewis                        │
└─────────────────────────────────────┘
```

---

## Verification Checklist

- [ ] .env file exists with correct credentials
- [ ] `DB_USER=lewis`
- [ ] `DB_PASSWORD=StrongPassword123`
- [ ] `DB_NAME=stock`
- [ ] `DB_SERVER=localhost`
- [ ] SQL Server is running
- [ ] User "lewis" exists in SQL Server
- [ ] Database "stock" exists
- [ ] TCP/IP protocol enabled in SQL Server Configuration Manager
- [ ] `node test-connection.js` shows ✅ CONNECTED SUCCESSFULLY
- [ ] `npm run dev` starts backend on port 5000
- [ ] `curl http://localhost:5000/api/health` returns 200 OK
- [ ] Frontend connects to API successfully

---

## Next Steps

1. ✅ Environment variables configured
2. ✅ Database connection code updated
3. ✅ Test connection script updated
4. → Run `node test-connection.js` to verify connection
5. → Start backend with `npm run dev`
6. → Verify frontend connects and loads products

---

## Support

For issues, check:
1. `.env` file has correct values
2. SQL Server is running
3. TCP/IP is enabled
4. Firewall allows port 1433
5. User "lewis" has correct permissions
6. Database "stock" exists
7. Run `node test-connection.js` for detailed diagnostics

**Status:** ✅ Backend Configuration Complete

All environment variables are properly configured and ready for testing!
