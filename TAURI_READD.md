# Re-adding Tauri to the Project

This document provides instructions for re-adding Tauri to your project when you're ready. The Tauri setup was removed from the project as of the current commit. Follow these steps to reintegrate it.

## Prerequisites

- **Rust**: Required for Tauri. [Install Rust](https://www.rust-lang.org/tools/install)
- **Node.js or Bun**: Package manager for the frontend
- **System dependencies** (varies by OS):
  - **Windows**: Visual C++ build tools
  - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
  - **Linux**: Development libraries (gcc, webkit2gtk, etc.)

For detailed system requirements, see [Tauri Prerequisites](https://v2.tauri.app/start/prerequisites/)

## Option 1: Using Bun (Recommended)

If you're using Bun as your package manager:

```bash
# Navigate to project root
cd /path/to/project

# Create a new Tauri app skeleton using Bun
bun create tauri-app

# When prompted, select:
# - Frontend: React
# - TypeScript: Yes
# - Package manager: Bun
# - Build backend: No (we'll configure manually)

# Initialize Tauri in the current project
bun run tauri init
```

## Option 2: Using Node/npm

If you prefer npm:

```bash
# Navigate to project root
cd /path/to/project

# Install Tauri CLI
npm install --save-dev @tauri-apps/cli

# Add Tauri API to dependencies
npm install @tauri-apps/api

# Initialize Tauri
npx tauri init
```

## Manual Setup Steps

### 1. Install Tauri Packages

```bash
# Using Bun
bun add -D @tauri-apps/cli
bun add @tauri-apps/api

# Using npm
npm install --save-dev @tauri-apps/cli
npm install @tauri-apps/api
```

### 2. Create Tauri Configuration

Create `tauri.conf.json` in your project root with:

```json
{
  "productName": "vite_react_shadcn_ts",
  "version": "0.0.0",
  "identifier": "com.vite.app",
  "build": {
    "frontendDist": "dist",
    "devUrl": "http://localhost:5173",
    "beforeDevCommand": "bun run dev",
    "beforeBuildCommand": "bun run build",
    "devPath": "../dist"
  },
  "app": {
    "windows": [
      {
        "title": "Inventory Management",
        "width": 1200,
        "height": 800,
        "resizable": true
      }
    ]
  }
}
```

### 3. Create Rust Backend

Initialize the Rust backend:

```bash
# Using Tauri CLI (recommended)
npx tauri init
# or with Bun
bun run tauri init
```

This will create the `src-tauri` folder with necessary Rust files.

### 4. Update package.json Scripts

Add/update the following scripts in `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "dev:backend": "cd backend && npm run dev",
    "dev:full": "concurrently \"npm run dev\" \"npm run dev:backend\"",
    "dev:tauri": "tauri dev",
    "dev:all": "concurrently \"npm run dev\" \"npm run dev:backend\" \"npm run dev:tauri\"",
    "build": "vite build",
    "build:tauri": "tauri build",
    "build:all": "npm run build && tauri build"
  }
}
```

### 5. Configure CORS (Backend)

Update `backend/index.js` to include Tauri origins in CORS configuration:

```javascript
app.use(cors({
  origin: [
    'http://localhost:8080',
    'http://localhost:5173',
    'http://127.0.0.1:8080',
    'http://127.0.0.1:5173',
    'tauri://localhost',
    'http://tauri.localhost',
    'http://tauri.app'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

Also update the console output:

```javascript
console.log(`🌍 CORS enabled for:`);
console.log(`   - http://localhost:8080 (Frontend)`);
console.log(`   - http://localhost:5173 (Vite)`);
console.log(`   - tauri://localhost (Desktop App)`);
```

### 6. Update Frontend to Use Tauri API (Optional)

If you want to use Tauri features in your frontend, import the API:

```typescript
// In your React components
import { invoke } from '@tauri-apps/api/core';

// Example: Call Tauri backend
const result = await invoke('your_command_name', { arg: 'value' });
```

## Running the Project

After setup is complete:

```bash
# Development mode with all services
bun run dev:all

# Or start individually
bun run dev:tauri       # Tauri desktop app
bun run dev              # Frontend (Vite)
bun run dev:backend      # Backend (Express)

# Build for production
bun run build:tauri
```

## Troubleshooting

### Rust Compilation Issues
- Ensure Rust is updated: `rustup update`
- Clear Rust cache: `cargo clean` (in src-tauri)

### Port Conflicts
- Ensure ports 5173 (Vite), 5000 (Backend), and others are available
- Change Tauri's dev URL if needed in `tauri.conf.json`

### Build Issues
- Run `bun install` or `npm install` to ensure all dependencies are installed
- Check Node/Bun and Rust versions are compatible

### macOS Code Signing
- May be required for packaged apps
- See [Tauri macOS signing guide](https://v2.tauri.app/guides/distribution/sign-macos/)

## Resources

- [Tauri Official Documentation](https://tauri.app/)
- [Tauri API Docs](https://docs.rs/tauri/)
- [Tauri Community Discord](https://discord.gg/tauri)

## Notes

- The frontend was originally built with Vite + React + TypeScript
- Backend uses Express.js running on port 5000
- Database is managed separately (see backend configuration)
- Ensure both frontend and backend are running for full functionality

---

**Created**: January 2025  
**Project**: vite_react_shadcn_ts with Express Backend
