const express = require('express');
const cors = require('cors');
require('dotenv').config();

const productRoutes = require('./routes/products');
const analyticsRoutes = require('./routes/analytics');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware - IMPORTANT for JSON POST requests
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// CORS Configuration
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

// Request logging middleware (development)
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    if (req.body && Object.keys(req.body).length > 0) {
      console.log('Body:', JSON.stringify(req.body, null, 2));
    }
    next();
  });
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Database connection test endpoint
app.get('/api/test-connection', async (req, res) => {
  try {
    const { poolPromise } = require('./db');
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT TOP 1 * FROM products');

    res.json({
      status: 'connected',
      message: '✅ Successfully connected to SQL Server (stock database)',
      database: process.env.DB_NAME || 'stock',
      server: process.env.DB_SERVER || 'Ali\\SQLEXPRESS',
      sampleRecord: result.recordset?.[0] || null,
      recordCount: result.recordset?.length || 0
    });
  } catch (error) {
    console.error('Database test failed:', error);
    res.status(500).json({
      status: 'error',
      message: '❌ Failed to connect to SQL Server',
      error: error.message
    });
  }
});

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/analytics', analyticsRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Error:', err);

  // Check if response already sent
  if (res.headersSent) {
    return next(err);
  }

  // Handle specific error types
  if (err.name === 'SyntaxError') {
    return res.status(400).json({
      error: 'Invalid JSON in request body',
      message: err.message
    });
  }

  res.status(err.status || 500).json({
    error: err.error || 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
    method: req.method
  });
});

const server = app.listen(PORT, () => {
  console.log(`\n✅ Inventory Management API Server`);
  console.log(`📍 Running on http://localhost:${PORT}`);
  console.log(`🌍 CORS enabled for:`);
  console.log(`   - http://localhost:8080 (Frontend)`);
  console.log(`   - http://localhost:5173 (Vite)`);
  console.log(`   - tauri://localhost (Desktop App - Tauri)`);
  console.log(`\n📚 API Endpoints:`);
  console.log(`   GET  /api/health (Health check)`);
  console.log(`   GET  /api/test-connection (Test database connection)`);
  console.log(`   GET  /api/products (Get all products)`);
  console.log(`   GET  /api/products/:id (Get product by ID)`);
  console.log(`   POST /api/products (Create new product)`);
  console.log(`   PUT  /api/products/:id (Update product)`);
  console.log(`   DELETE /api/products/:id (Delete product)`);
  console.log(`   GET  /api/analytics/stats (Dashboard statistics)`);
  console.log(`   GET  /api/analytics/low-stock (Low stock products)`);
  console.log(`   GET  /api/analytics/categories (Category breakdown)`);
  console.log(`   GET  /api/analytics/margins (Profit margins)`);
  console.log(`\n`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM received, closing server...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

module.exports = app;
