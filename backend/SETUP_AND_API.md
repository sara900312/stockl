# Backend Setup and API Documentation

## Database Configuration

### Connection Details
- **Server**: Ali\SQLEXPRESS (Windows Authentication)
- **Database**: stock
- **Port**: 1433
- **Authentication**: Windows Authentication (Trusted Connection)
- **TCP/IP**: Must be enabled in SQL Server Configuration Manager

### Products Table Schema

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| id | uniqueidentifier | NO | Primary Key (UUID) |
| name | nvarchar | NO | Product name |
| category | nvarchar | NO | Category (Men, Women, Kids, Accessories, etc.) |
| type | nvarchar | NO | Product type (T-shirt, Jeans, Dress, etc.) |
| brand | nvarchar | YES | Brand name |
| size | nvarchar | NO | Size (S, M, L, XL, 32, etc.) |
| color | nvarchar | NO | Color |
| quantity | int | NO | Stock quantity |
| cost_price | decimal | NO | Cost price |
| selling_price | decimal | NO | Selling price |
| sku | nvarchar | YES | Stock keeping unit (must be unique) |
| season | nvarchar | YES | Season (Summer, Winter, All-season) |
| notes | nvarchar | YES | Additional notes |
| image | nvarchar | YES | Image URL |
| createdAt | datetime2 | YES | Created timestamp (auto-filled) |
| updatedAt | datetime2 | YES | Updated timestamp (auto-filled) |

## Setup Instructions

### 1. Prerequisites
- SQL Server 2019+ installed locally
- Node.js 14+ installed
- npm package manager

### 2. Install Dependencies
```bash
cd backend
npm install
```

This will install:
- `express` - Web framework
- `mssql` - SQL Server driver
- `cors` - Cross-origin resource sharing
- `body-parser` - Request parsing
- `dotenv` - Environment variables
- `uuid` - UUID generation
- `nodemon` - Development auto-reload

### 3. Verify Database Connection

Before running the server, test the connection:

```bash
node test-connection.js
```

**Expected Output:**
```
📊 Testing SQL Server Connection
================================

Connection Config:
  Server: Ali\SQLEXPRESS
  Database: stock
  Port: 1433
  Authentication: Windows (Trusted Connection)

✅ Successfully connected to SQL Server!

Testing query: SELECT TOP 1 * FROM products

✅ Test query successful!

Sample Product Record:
{
  id: "550e8400-e29b-41d4-a716-446655440000",
  name: "Classic Cotton T-Shirt",
  category: "Men",
  ...
}

✅ All tests passed!
```

### 4. Start the Development Server
```bash
npm run dev
```

The server will start on `http://localhost:5000`

### 5. Test API Connection
Visit: `http://localhost:5000/api/test-connection`

Expected Response:
```json
{
  "status": "connected",
  "message": "✅ Successfully connected to SQL Server (stock database)",
  "database": "stock",
  "server": "Ali\\SQLEXPRESS",
  "sampleRecord": { ... },
  "recordCount": 1
}
```

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Products CRUD

#### GET /products
Get all products (ordered by creation date)

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Classic Cotton T-Shirt",
    "category": "Men",
    "type": "T-shirt",
    "brand": "Urban Basics",
    "size": "M",
    "color": "Navy",
    "quantity": 24,
    "costPrice": 12.00,
    "sellingPrice": 29.99,
    "sku": "UB-TSH-001",
    "season": "All-season",
    "notes": "Best seller item",
    "image": "",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

#### GET /products/:id
Get a specific product by ID

**Request:**
```
GET /products/550e8400-e29b-41d4-a716-446655440000
```

**Response:** (Same structure as above, single object)

**Error Response:**
```json
{
  "error": "Product not found"
}
```

#### POST /products
Create a new product

**Required Fields:**
- name
- category
- type
- size
- color
- quantity
- costPrice
- sellingPrice

**Optional Fields:**
- brand
- sku
- season
- notes
- image

**Request Body:**
```json
{
  "name": "Slim Fit Jeans",
  "category": "Men",
  "type": "Jeans",
  "brand": "Denim Co",
  "size": "32",
  "color": "Blue",
  "quantity": 15,
  "costPrice": 35.00,
  "sellingPrice": 79.99,
  "sku": "DC-JNS-002",
  "season": "All-season",
  "notes": "Popular item",
  "image": "http://example.com/image.jpg"
}
```

**Response:** (HTTP 201)
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440001",
  "name": "Slim Fit Jeans",
  "category": "Men",
  "type": "Jeans",
  "brand": "Denim Co",
  "size": "32",
  "color": "Blue",
  "quantity": 15,
  "costPrice": 35.00,
  "sellingPrice": 79.99,
  "sku": "DC-JNS-002",
  "season": "All-season",
  "notes": "Popular item",
  "image": "http://example.com/image.jpg",
  "createdAt": "2024-01-16T12:45:00.000Z",
  "updatedAt": "2024-01-16T12:45:00.000Z"
}
```

**Error Response (400):**
```json
{
  "error": "Missing required fields",
  "required": ["name", "category", "type", "size", "color", "quantity", "costPrice", "sellingPrice"],
  "optional": ["brand", "sku", "season", "notes", "image"]
}
```

**Error Response (400 - Duplicate SKU):**
```json
{
  "error": "SKU must be unique",
  "message": "Violation of UNIQUE KEY constraint 'UQ_sku'"
}
```

#### PUT /products/:id
Update an existing product

**Request:**
```
PUT /products/550e8400-e29b-41d4-a716-446655440000
```

**Request Body:** (Any combination of fields to update)
```json
{
  "quantity": 20,
  "sellingPrice": 34.99,
  "notes": "Updated price"
}
```

**Response:** (Updated product object)

**Error Response (404):**
```json
{
  "error": "Product not found"
}
```

#### DELETE /products/:id
Delete a product

**Request:**
```
DELETE /products/550e8400-e29b-41d4-a716-446655440000
```

**Response:** (HTTP 200)
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "id": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Error Response (404):**
```json
{
  "error": "Product not found"
}
```

### Analytics Endpoints

#### GET /analytics/stats
Get dashboard statistics

**Response:**
```json
{
  "totalProducts": 25,
  "totalStockValue": 5234.50,
  "lowStockCount": 3,
  "outOfStockCount": 1,
  "averageInventoryValue": 209.38,
  "totalUnitsInStock": 156
}
```

#### GET /analytics/low-stock
Get products with low stock (quantity <= 5)

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Silk Blouse",
    "category": "Women",
    "quantity": 2,
    "sellingPrice": 99.99
  }
]
```

#### GET /analytics/categories
Get category breakdown

**Response:**
```json
[
  {
    "category": "Men",
    "count": 8,
    "totalQuantity": 45,
    "totalValue": 2345.67
  },
  {
    "category": "Women",
    "count": 10,
    "totalQuantity": 55,
    "totalValue": 3456.78
  }
]
```

#### GET /analytics/margins
Get profit margin analysis

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Classic Cotton T-Shirt",
    "category": "Men",
    "costPrice": 12.00,
    "sellingPrice": 29.99,
    "marginPercent": 149.92,
    "marginAmount": 17.99
  }
]
```

### Health Check

#### GET /health
Basic health check endpoint

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-16T12:45:00.000Z",
  "environment": "development"
}
```

### Test Connection

#### GET /test-connection
Test database connection

**Response:**
```json
{
  "status": "connected",
  "message": "✅ Successfully connected to SQL Server (stock database)",
  "database": "stock",
  "server": "Ali\\SQLEXPRESS",
  "sampleRecord": { ... },
  "recordCount": 1
}
```

## Data Mapping

The backend automatically maps database column names to API response camelCase:

| Database Column | API Response |
|-----------------|--------------|
| id | id |
| name | name |
| category | category |
| type | type |
| brand | brand |
| size | size |
| color | color |
| quantity | quantity |
| cost_price | costPrice |
| selling_price | sellingPrice |
| sku | sku |
| season | season |
| notes | notes |
| image | image |
| createdAt | createdAt |
| updatedAt | updatedAt |

## Error Handling

All endpoints return appropriate HTTP status codes:

- **200 OK** - Successful GET/PUT/DELETE
- **201 Created** - Successful POST
- **400 Bad Request** - Invalid input or missing required fields
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Database or server error

Error responses always include:
```json
{
  "error": "Error message",
  "message": "Detailed error message"
}
```

## Environment Variables

The `.env` file contains:
```
DB_SERVER=Ali\SQLEXPRESS
DB_PORT=1433
DB_NAME=stock
PORT=5000
NODE_ENV=development
```

## Troubleshooting

### Connection Failed Error
1. Verify SQL Server is running: `Services.msc` > SQL Server (SQLEXPRESS)
2. Check TCP/IP is enabled: SQL Server Configuration Manager > Network Configuration
3. Verify database "stock" exists
4. Test with `node test-connection.js`

### Port Already in Use
Change PORT in `.env` or environment variable:
```bash
set PORT=5001
npm run dev
```

### Permission Denied (Windows Auth)
- Run as Administrator
- Ensure current Windows user has SQL Server access
- Check SQL Server login permissions

### CORS Issues
CORS is configured for:
- http://localhost:8080
- http://localhost:5173
- http://127.0.0.1:8080
- http://127.0.0.1:5173
- tauri://localhost
- http://tauri.localhost
- http://tauri.app

Add more origins in `backend/index.js` if needed.

## Development

### Start Server with Auto-Reload
```bash
npm run dev
```

### Run Tests
```bash
node test-connection.js
```

### View Server Logs
The server logs all requests to console:
```
[2024-01-16T12:45:00.000Z] GET /api/products
[2024-01-16T12:46:00.000Z] POST /api/products
Body: { name: "...", ... }
```

## Next Steps

1. Initialize database with sample data (if not already done)
2. Test all endpoints using Postman or curl
3. Verify frontend can connect and fetch products
4. Monitor server logs for any errors

For more information, see the main README.md in the project root.
