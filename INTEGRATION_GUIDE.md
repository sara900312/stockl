# Integration Guide - Full Stack Setup Completion

This guide covers the complete integration of the full-stack inventory management system with backend, frontend, and Tauri desktop app.

## ✅ Setup Verification Checklist

### Backend Setup
- ✅ `backend/package.json` - Express and SQLite dependencies
- ✅ `backend/index.js` - Express server with CORS and routes
- ✅ `backend/db.js` - SQLite connection and helpers
- ✅ `backend/routes/products.js` - CRUD API endpoints
- ✅ `backend/routes/analytics.js` - Analytics endpoints
- ✅ `backend/scripts/init-db.js` - Database initialization script
- ✅ `backend/.env.example` - Environment template
- ✅ `backend/API.md` - Complete API documentation

### Frontend Integration
- ✅ `src/services/api.ts` - Centralized API service
- ✅ `src/context/ProductContext.tsx` - Updated to use backend APIs
- ✅ `src/types/product.ts` - Updated type definitions
- ✅ `src/pages/Dashboard.tsx` - Uses analytics API
- ✅ `vite.config.ts` - Configured with API proxy

### Tauri Desktop
- ✅ `src-tauri/tauri.conf.json` - Tauri configuration
- ✅ `src-tauri/Cargo.toml` - Rust dependencies
- ✅ `src-tauri/src/main.rs` - Tauri app entry point
- ✅ `src-tauri/src/lib.rs` - Tauri library module
- ✅ `src-tauri/build.rs` - Build script

### Root Configuration
- ✅ `package.json` - Updated with backend scripts and concurrently
- ✅ `.env.example` - Environment configuration
- ✅ `SETUP.md` - Setup documentation

## Quick Start Instructions

### 1. Install All Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
npm run backend:install
```

### 2. Initialize Database

```bash
# Create SQLite database with mock data
npm run backend:init-db
```

Check that `backend/inventory.db` was created.

### 3. Run Development Environment

#### Option A: Full Stack (Frontend + Backend)
```bash
npm run dev:full
```
- Frontend: http://localhost:8080
- Backend: http://localhost:5000

#### Option B: Frontend Only (Backend must be running separately)
```bash
npm run dev
```
Open another terminal:
```bash
npm run dev:backend
```

#### Option C: Backend Only
```bash
npm run dev:backend
```

### 4. Verify Backend is Running

```bash
# Health check
curl http://localhost:5000/api/health

# Should return: {"status":"ok","timestamp":"..."}
```

### 5. Verify Frontend connects to Backend

1. Open http://localhost:8080
2. Check browser console (F12 → Console tab)
3. You should see products loaded from the backend
4. Navigate to Dashboard → should show stats from API

## API Integration Testing

### Test with curl

```bash
# Get all products
curl http://localhost:5000/api/products

# Get dashboard stats
curl http://localhost:5000/api/analytics/stats

# Get low stock items
curl http://localhost:5000/api/analytics/low-stock

# Create a product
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

### Test with Postman

1. Import the endpoints from `backend/API.md`
2. Create requests to test each endpoint
3. Verify request/response structure

## Frontend Components Integration

All React components already use the `useProducts` hook from the context. The context has been updated to:

1. **Fetch from Backend**: `ProductContext` now calls `productsAPI.getAll()` on mount
2. **Async Operations**: All CRUD operations are now async and return promises
3. **Error Handling**: Errors are captured in the context state
4. **Loading State**: `loading` state indicates data is being fetched

### Component Updates Completed

#### Dashboard Component
```typescript
// Now uses analytics API instead of local calculations
const [stats, setStats] = useState<DashboardStats | null>(null);

useEffect(() => {
  const fetchStats = async () => {
    const [statsData, categoriesData] = await Promise.all([
      analyticsAPI.getStats(),
      analyticsAPI.getCategories()
    ]);
    setStats(statsData);
  };
  fetchStats();
}, []);
```

#### ProductContext Hook
```typescript
const { products, loading, error, addProduct, updateProduct, deleteProduct } = useProducts();

// Example: Create product
try {
  await addProduct({
    name: 'New Product',
    category: 'Men',
    // ... other fields
  });
} catch (error) {
  console.error('Failed to add product:', error);
}
```

## Tauri Desktop Integration

### Prerequisites
1. Install Rust: https://rustup.rs/
2. Ensure Node.js is installed

### First Time Tauri Setup

The Tauri configuration files are ready. To initialize Tauri in your development environment:

```bash
# Option 1: Using npx (no global installation)
npx @tauri-apps/cli init

# Option 2: Install globally (optional)
npm install -g @tauri-apps/cli
tauri init
```

When prompted:
- App name: `Inventory Manager`
- Window title: `Inventory Manager`
- Web assets folder: `../dist` (relative to src-tauri)
- Dev server URL: `http://localhost:5173`
- Dev build command: Leave default

### Running Tauri Development

```bash
npm run tauri dev
```

This will:
1. Start the Vite frontend dev server
2. Start the Express backend server
3. Open the Tauri desktop window

The desktop app will connect to the backend via HTTP.

### Building Tauri Desktop App

```bash
npm run tauri build
```

Output locations:
- **macOS**: `src-tauri/target/release/bundle/dmg/`
- **Windows**: `src-tauri/target/release/bundle/msi/`
- **Linux**: `src-tauri/target/release/bundle/appimage/`

## Environment Variables

### Development Environment

**Root `.env` file (optional):**
```env
VITE_API_URL=http://localhost:5000/api
```

**Backend `.env` file (optional):**
```env
PORT=5000
NODE_ENV=development
```

### Production Environment

When deploying:

1. **Frontend**: Build and deploy to hosting service
   ```bash
   npm run build
   ```

2. **Backend**: Deploy Node.js to a server
   - Set `VITE_API_URL` to your production API URL
   - Environment variables on the server

3. **Desktop**: Users can download the built app from your distribution platform

## File Structure Summary

```
project-root/
├── backend/                 # Node.js + Express
│   ├── routes/
│   │   ├── products.js      # Product CRUD endpoints
│   │   └── analytics.js     # Analytics endpoints
│   ├── scripts/
│   │   └── init-db.js       # Database initialization
│   ├── index.js             # Express server
│   ├── db.js                # SQLite connection
│   ├── package.json
│   ├── inventory.db         # Created after init
│   └── API.md               # API documentation
│
├── src/                     # React Frontend
│   ├── services/
│   │   └── api.ts           # ← API service (NEW)
│   ├── context/
│   │   └── ProductContext.tsx # ← Updated to use API
│   ├── pages/
│   ├── components/
│   ├── types/
│   └── ...
│
├── src-tauri/              # Tauri Desktop
│   ├── tauri.conf.json
│   ├── Cargo.toml
│   ├── src/
│   │   ├── main.rs
│   │   └── lib.rs
│   └── build.rs
│
├── package.json            # ← Updated with backend scripts
├── vite.config.ts          # ← Updated with API proxy
├── SETUP.md                # Setup instructions
├── INTEGRATION_GUIDE.md    # This file
└── .env.example
```

## Troubleshooting

### Backend won't start

**Error**: `Error: listen EADDRINUSE :::5000`
- **Solution**: Port 5000 is in use. Kill the process:
  ```bash
  # macOS/Linux
  lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9
  
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

**Error**: `Cannot find module 'sqlite3'`
- **Solution**: Install backend dependencies:
  ```bash
  npm run backend:install
  ```

### Frontend can't reach backend

**Error**: `CORS policy: Cross-Origin Request Blocked`
- **Solution**: Ensure backend is running and CORS is enabled
  - Backend should be running on `http://localhost:5000`
  - Check `backend/index.js` for CORS configuration

**Error**: `API Error: Failed to fetch products`
- **Solution**: Check browser console for details
  - Ensure `VITE_API_URL` is set correctly
  - Check Network tab in DevTools to see request URL

### Database errors

**Error**: `SQLITE_CANTOPEN`
- **Solution**: 
  ```bash
  # Reinitialize database
  npm run backend:init-db
  ```

**Error**: `UNIQUE constraint failed: products.sku`
- **Solution**: The SKU already exists in the database
  - Use a different SKU or check backend/inventory.db

### Tauri build fails

**Error**: `error: toolchain 'stable' not installed`
- **Solution**: 
  ```bash
  rustup update
  rustup install stable
  ```

**Error**: System dependencies not installed (Linux)
- **Solution**: Install required packages:
  ```bash
  # Ubuntu/Debian
  sudo apt-get install libssl-dev libglib2.0-0 libayatana-appindicator3-1
  
  # Fedora
  sudo dnf install openssl-devel
  ```

## Next Steps

### 1. Customize the Application
- [ ] Update product categories if needed
- [ ] Add authentication if required
- [ ] Implement additional features

### 2. Database Customization
- [ ] Modify product schema in `backend/scripts/init-db.js`
- [ ] Add additional tables for users, orders, etc.

### 3. Tauri Customization
- [ ] Update app icons in `src-tauri/icons/`
- [ ] Customize window properties in `src-tauri/tauri.conf.json`
- [ ] Add native Tauri commands in `src-tauri/src/lib.rs`

### 4. Deployment
- [ ] Deploy backend to a Node.js hosting service
- [ ] Build and deploy frontend to static hosting
- [ ] Build and distribute Tauri desktop app

### 5. Testing
- [ ] Write tests for backend routes
- [ ] Write tests for React components
- [ ] Test Tauri desktop app on different platforms

## Summary of Changes Made

### Backend Created
- ✅ Express server with error handling and CORS
- ✅ SQLite database with proper schema
- ✅ Complete CRUD API for products
- ✅ Analytics endpoints for dashboard stats
- ✅ Database initialization with mock data

### Frontend Updated
- ✅ API service for backend communication
- ✅ ProductContext now fetches from backend
- ✅ Dashboard uses analytics API
- ✅ Type definitions support backend response format
- ✅ Vite configured with API proxy

### Tauri Configured
- ✅ Complete Tauri configuration files
- ✅ Cargo.toml with all dependencies
- ✅ Rust entry points ready

### Scripts & Configuration
- ✅ Root package.json with full-stack scripts
- ✅ Environment configuration files
- ✅ Comprehensive documentation

## Running the Complete Application

### Development
```bash
# Terminal 1 - Full stack (frontend + backend)
npm run dev:full

# OR separate terminals
# Terminal 1
npm run dev

# Terminal 2
npm run dev:backend
```

### Desktop
```bash
# After installing Rust
npm run tauri dev
```

### Production
```bash
# Build frontend
npm run build

# Deploy backend to production server
# Build desktop app
npm run tauri build
```

---

**The full-stack integration is now complete!** All systems are ready for development, testing, and deployment. Follow the troubleshooting guide if you encounter any issues.
