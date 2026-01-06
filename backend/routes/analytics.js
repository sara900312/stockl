const express = require('express');
const { getAll, getOne } = require('../db');

const router = express.Router();

// GET dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    // Single query for all stats to be efficient
    const result = await getOne(`
      SELECT
        (SELECT COUNT(*) FROM products) as totalProducts,
        ISNULL(SUM(quantity * selling_price), 0) as totalStockValue,
        (SELECT COUNT(*) FROM products WHERE quantity <= 5) as lowStockCount,
        (SELECT COUNT(*) FROM products WHERE quantity = 0) as outOfStockCount,
        ISNULL(AVG(quantity * selling_price), 0) as averageInventoryValue,
        ISNULL(SUM(quantity), 0) as totalUnitsInStock
      FROM products
    `);

    res.json({
      totalProducts: result?.totalProducts || 0,
      totalStockValue: result?.totalStockValue || 0,
      lowStockCount: result?.lowStockCount || 0,
      outOfStockCount: result?.outOfStockCount || 0,
      averageInventoryValue: result?.averageInventoryValue || 0,
      totalUnitsInStock: result?.totalUnitsInStock || 0
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      error: 'Failed to fetch stats',
      message: error.message
    });
  }
});

// GET low stock products
router.get('/low-stock', async (req, res) => {
  try {
    const products = await getAll(`
      SELECT TOP 10
        id, name, category, quantity, selling_price
      FROM products
      WHERE quantity <= 5
      ORDER BY quantity ASC
    `);

    // Map results to camelCase
    const mappedProducts = products.map(p => ({
      id: p.id.toString(),
      name: p.name,
      category: p.category,
      quantity: p.quantity,
      sellingPrice: p.selling_price
    }));

    res.json(mappedProducts);
  } catch (error) {
    console.error('Error fetching low stock items:', error);
    res.status(500).json({
      error: 'Failed to fetch low stock items',
      message: error.message
    });
  }
});

// GET category breakdown
router.get('/categories', async (req, res) => {
  try {
    const categories = await getAll(`
      SELECT
        category,
        COUNT(*) as count,
        ISNULL(SUM(quantity), 0) as totalQuantity,
        ISNULL(SUM(quantity * selling_price), 0) as totalValue
      FROM products
      GROUP BY category
      ORDER BY totalValue DESC
    `);

    res.json(categories);
  } catch (error) {
    console.error('Error fetching category stats:', error);
    res.status(500).json({
      error: 'Failed to fetch category stats',
      message: error.message
    });
  }
});

// GET profit margin analysis
router.get('/margins', async (req, res) => {
  try {
    const margins = await getAll(`
      SELECT
        id,
        name,
        category,
        cost_price as costPrice,
        selling_price as sellingPrice,
        CASE
          WHEN cost_price > 0
          THEN ROUND((selling_price - cost_price) / cost_price * 100, 2)
          ELSE 0
        END as marginPercent,
        (selling_price - cost_price) as marginAmount
      FROM products
      WHERE cost_price > 0
      ORDER BY marginPercent DESC
    `);

    // Map results to camelCase and convert uuid to string
    const mappedMargins = margins.map(m => ({
      id: m.id.toString(),
      name: m.name,
      category: m.category,
      costPrice: m.costPrice,
      sellingPrice: m.sellingPrice,
      marginPercent: m.marginPercent,
      marginAmount: m.marginAmount
    }));

    res.json(mappedMargins);
  } catch (error) {
    console.error('Error fetching margin analysis:', error);
    res.status(500).json({
      error: 'Failed to fetch margin analysis',
      message: error.message
    });
  }
});

module.exports = router;
