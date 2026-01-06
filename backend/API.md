# Inventory Management Backend API

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### Products

#### GET /products
Retrieve all products

**Response:**
```json
[
  {
    "id": 1,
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
    "createdAt": "2024-01-15T00:00:00.000Z",
    "updatedAt": "2024-01-15T00:00:00.000Z"
  }
]
```

#### GET /products/:id
Retrieve a specific product by ID

**Parameters:**
- `id` (integer) - Product ID

**Response:**
Same as single product object above

#### POST /products
Create a new product

**Request Body:**
```json
{
  "name": "String (required)",
  "category": "Men|Women|Kids|Accessories (required)",
  "type": "String (required)",
  "brand": "String (required)",
  "size": "String (required)",
  "color": "String (required)",
  "quantity": "Number (required)",
  "costPrice": "Number (required)",
  "sellingPrice": "Number (required)",
  "sku": "String (optional, must be unique)",
  "season": "Summer|Winter|All-season (required)",
  "notes": "String (optional)",
  "image": "String (optional)"
}
```

**Response:**
- Status: 201 Created
- Returns created product with ID

#### PUT /products/:id
Update a product

**Parameters:**
- `id` (integer) - Product ID

**Request Body:**
Any fields to update (all optional)

**Response:**
Updated product object

#### DELETE /products/:id
Delete a product

**Parameters:**
- `id` (integer) - Product ID

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "id": 1
}
```

### Analytics

#### GET /analytics/stats
Get dashboard statistics

**Response:**
```json
{
  "totalProducts": 8,
  "totalStockValue": 2845.20,
  "lowStockCount": 3,
  "outOfStockCount": 1,
  "averageInventoryValue": 355.65,
  "totalUnitsInStock": 69
}
```

#### GET /analytics/low-stock
Get products with low stock (quantity <= 5)

**Response:**
```json
[
  {
    "id": 2,
    "name": "Slim Fit Jeans",
    "category": "Men",
    "quantity": 3,
    "sellingPrice": 79.99
  }
]
```

#### GET /analytics/categories
Get category-wise breakdown

**Response:**
```json
[
  {
    "category": "Men",
    "count": 3,
    "totalQuantity": 39,
    "totalValue": 1450.50
  }
]
```

#### GET /analytics/margins
Get profit margin analysis

**Response:**
```json
[
  {
    "id": 1,
    "name": "Classic Cotton T-Shirt",
    "category": "Men",
    "costPrice": 12.00,
    "sellingPrice": 29.99,
    "marginPercent": 149.92,
    "marginAmount": 17.99
  }
]
```

## Health Check

#### GET /api/health
Check if the server is running

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Error Responses

All endpoints return error responses in the following format:
```json
{
  "error": "Error type",
  "message": "Detailed error message"
}
```

Common HTTP Status Codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:8080` (Vite dev server)
- `http://localhost:5173` (Vite alternative port)
- `http://127.0.0.1:8080`
- `http://127.0.0.1:5173`
- `tauri://localhost` (Tauri desktop app)
- `http://tauri.localhost`
