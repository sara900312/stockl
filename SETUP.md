# Inventory Management System - Full Stack Setup Guide

This is a complete full-stack inventory management application with:
- **Frontend**: React + Vite + shadcn/ui (modern web app)
- **Backend**: Node.js + Express + SQLite (REST APIs)
- **Desktop**: Tauri integration (native desktop app)

## Project Structure

```
project-root/
├── src/                  # React frontend source
│   ├── components/       # React components
│   ├── pages/           # Page components
│   ├── services/        # API service layer
│   ├── types/           # TypeScript types
│   └── ...
├── backend/             # Node.js + Express backend
│   ├── routes/          # API endpoints
│   ├── scripts/         # Database initialization
│   ├── index.js         # Express server entry
│   ├── db.js            # SQLite connection
│   ├── package.json     # Backend dependencies
│   └── inventory.db     # SQLite database (created after init)
├── src-tauri/           # Tauri desktop configuration
│   ├── tauri.conf.json  # Tauri configuration
│   ├── Cargo.toml       # Rust dependencies
│   ├── src/             # Rust source files
│   └── icons/           # App icons
├── package.json         # Root package (frontend + scripts)
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── ...
```

## Prerequisites

### For Backend
- Node.js 16+ and npm/yarn/pnpm

### For Desktop (Tauri)
- Node.js 16+
- Rust (for building desktop app)
  - Install from https://rustup.rs/
- System dependencies (varies by OS):
  - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
  - **Windows**: Microsoft Visual C++ Build Tools
  - **Linux**: `build-essential`, `libssl-dev`, `libglib2.0-0`, etc.

## Installation & Setup

### Step 1: Install Root Dependencies

```bash
npm install
# or
yarn install
```

### Step 2: Install Backend Dependencies

```bash
npm run backend:install
# This runs: cd backend && npm install
```

### Step 3: Initialize Database

```bash
npm run backend:init-db
# This creates SQLite database and inserts mock data
```

A file `backend/inventory.db` will be created with the sample product data.

### Step 4: Create Environment Files

**Root .env** (optional, for custom API URL):
```bash
cp .env.example .env
```

**Backend .env** (optional):
```bash
cp backend/.env.example backend/.env
```

## Running the Application

### Option 1: Development Mode (Web)

Run frontend and backend concurrently:

```bash
npm run dev:full
```

This will start:
- **Frontend**: http://localhost:8080
- **Backend**: http://localhost:5000

The frontend will automatically proxy API requests to the backend.

### Option 2: Frontend Only

If you only want to run the frontend:

```bash
npm run dev
```

The backend must be running separately (see Option 3).

### Option 3: Backend Only

If you only want to run the backend:

```bash
npm run dev:backend
```

Or directly in the backend folder:

```bash
cd backend
npm run dev
```

Backend will run on http://localhost:5000

### Option 4: Production Build

Build the frontend for production:

```bash
npm run build
```

Output will be in the `dist/` folder.

## Desktop Application (Tauri)

### Prerequisites
- Install Rust: https://rustup.rs/

### First Time Setup

Initialize Tauri in your system:

```bash
# Install Tauri CLI globally (optional)
npm install -g @tauri-apps/cli

# Or use it locally through npm
npx tauri init
```

### Running Desktop App

```bash
npm run tauri dev
```

This will:
1. Start the Vite frontend dev server
2. Start the backend API server
3. Launch the Tauri desktop application window

### Building Desktop App

```bash
npm run tauri build
```

This creates:
- **macOS**: `.dmg` installer in `src-tauri/target/release/bundle/dmg/`
- **Windows**: `.msi` installer in `src-tauri/target/release/bundle/msi/`
- **Linux**: `.AppImage` in `src-tauri/target/release/bundle/appimage/`

## API Documentation

Backend API endpoints are documented in `backend/API.md`

### Key Endpoints:
- `GET /api/products` - List all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/analytics/stats` - Dashboard statistics
- `GET /api/analytics/low-stock` - Low stock items
- `GET /api/analytics/categories` - Category breakdown

## Database Schema

### Products Table
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  type TEXT NOT NULL,
  brand TEXT NOT NULL,
  size TEXT NOT NULL,
  color TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0,
  costPrice REAL NOT NULL,
  sellingPrice REAL NOT NULL,
  sku TEXT UNIQUE,
  season TEXT NOT NULL,
  notes TEXT,
  image TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Frontend API Integration

The frontend uses a centralized API service (`src/services/api.ts`) for all backend communication.

Example usage in components:
```typescript
import { productsAPI } from '@/services/api';

// Get all products
const products = await productsAPI.getAll();

// Create product
const newProduct = await productsAPI.create({
  name: 'New Product',
  category: 'Men',
  // ... other fields
});

// Get statistics
const stats = await analyticsAPI.getStats();
```

## Troubleshooting

### Backend won't start
- Check if port 5000 is in use: `lsof -i :5000` (macOS/Linux)
- Ensure Node.js is installed: `node --version`
- Check backend logs for errors

### Frontend can't reach backend
- Ensure backend is running on `http://localhost:5000`
- Check browser console for CORS errors
- Verify `VITE_API_URL` environment variable if custom

### Tauri build fails
- Ensure Rust is installed: `rustc --version`
- Update Rust: `rustup update`
- Check system dependencies are installed
- Clear build cache: `rm -rf src-tauri/target`

### SQLite database errors
- Delete `backend/inventory.db` and re-run: `npm run backend:init-db`
- Check write permissions in backend folder
- Ensure Node.js has access to the folder

## Development Tips

### Hot Module Replacement (HMR)
Frontend has hot reloading enabled. Changes to React files will reflect immediately without full page reload.

### API Testing
Use tools like Postman or curl to test backend endpoints:

```bash
# Get all products
curl http://localhost:5000/api/products

# Create product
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

### Database Inspection
Use SQLite CLI to inspect the database:

```bash
sqlite3 backend/inventory.db
# Then use SQL queries like: SELECT * FROM products;
```

## Environment Configuration

### Development
- Frontend runs on `http://localhost:8080`
- Backend runs on `http://localhost:5000`
- CORS is enabled for both

### Production
- Build frontend: `npm run build`
- Deploy to hosting service (Vercel, Netlify, etc.)
- Backend can be deployed to Node.js hosting (Heroku, AWS, DigitalOcean, etc.)
- Update `VITE_API_URL` to point to production backend

### Tauri Desktop
- Backend runs locally in the desktop environment
- Frontend connects via `http://localhost:5000/api`
- No external API calls needed - everything is local

## Next Steps

1. **Update UI Integration**: Update React components to use the new API service instead of local context
2. **Add Authentication**: Implement user authentication if needed
3. **Customize Tauri**: Add app-specific Tauri commands for desktop features
4. **Deploy Backend**: Choose hosting platform and configure deployment
5. **Test Desktop Build**: Build and test the Tauri desktop application
6. **Customize Icons**: Replace Tauri default icons with your app branding

## Support

For more information:
- **Vite Documentation**: https://vitejs.dev/
- **React Documentation**: https://react.dev/
- **Express Documentation**: https://expressjs.com/
- **SQLite Documentation**: https://www.sqlite.org/
- **Tauri Documentation**: https://tauri.app/
- **Backend API Docs**: See `backend/API.md`

## License

MIT
