const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { getAll, getOne, runQuery } = require('../db');
const { mapProduct, mapProducts } = require('../utils/mappers');

const router = express.Router();

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await getAll(`
      SELECT
        id, name, category, type, brand, size, color, quantity,
        cost_price, selling_price, sku, season, notes, image,
        createdAt, updatedAt
      FROM products
      ORDER BY createdAt DESC
    `);
    res.json(mapProducts(products));
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      error: 'Failed to fetch products',
      message: error.message
    });
  }
});

// GET product by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await getOne(`
      SELECT
        id, name, category, type, brand, size, color, quantity,
        cost_price, selling_price, sku, season, notes, image,
        createdAt, updatedAt
      FROM products
      WHERE id = @id
    `, { id: id });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(mapProduct(product));
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      error: 'Failed to fetch product',
      message: error.message
    });
  }
});

// POST create new product
router.post('/', async (req, res) => {
  try {
    const {
      name, category, type, brand, size, color, quantity,
      costPrice, sellingPrice, sku, season, notes, image
    } = req.body;

    // Validation - check required fields
    if (!name || !category || !type || !size || !color ||
        quantity === undefined || quantity === null || !costPrice || !sellingPrice) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['name', 'category', 'type', 'size', 'color', 'quantity', 'costPrice', 'sellingPrice'],
        optional: ['brand', 'sku', 'season', 'notes', 'image']
      });
    }

    // Generate new UUID for product
    const newId = uuidv4();
    const now = new Date();

    // Insert product
    const result = await runQuery(`
      INSERT INTO products
        (id, name, category, type, brand, size, color, quantity,
         cost_price, selling_price, sku, season, notes, image, createdAt, updatedAt)
      VALUES
        (@id, @name, @category, @type, @brand, @size, @color, @quantity,
         @costPrice, @sellingPrice, @sku, @season, @notes, @image, @createdAt, @updatedAt)
    `, {
      id: newId,
      name: name || null,
      category: category || null,
      type: type || null,
      brand: brand || null,
      size: size || null,
      color: color || null,
      quantity: parseInt(quantity) || 0,
      costPrice: parseFloat(costPrice) || 0,
      sellingPrice: parseFloat(sellingPrice) || 0,
      sku: sku || null,
      season: season || null,
      notes: notes || null,
      image: image || null,
      createdAt: now,
      updatedAt: now
    });

    // Get the inserted product
    const newProduct = await getOne(`
      SELECT
        id, name, category, type, brand, size, color, quantity,
        cost_price, selling_price, sku, season, notes, image,
        createdAt, updatedAt
      FROM products
      WHERE id = @id
    `, { id: newId });

    res.status(201).json(mapProduct(newProduct));
  } catch (error) {
    console.error('Error creating product:', error);

    // Check for unique constraint violation on SKU
    if (error.message.includes('Violation of UNIQUE KEY constraint')) {
      return res.status(400).json({
        error: 'SKU must be unique',
        message: error.message
      });
    }

    res.status(500).json({
      error: 'Failed to create product',
      message: error.message
    });
  }
});

// PUT update product
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name, category, type, brand, size, color, quantity,
      costPrice, sellingPrice, sku, season, notes, image
    } = req.body;

    // Check if product exists
    const existing = await getOne(
      'SELECT id FROM products WHERE id = @id',
      { id: id }
    );

    if (!existing) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Build update query dynamically with proper parameterization
    const updates = [];
    const inputs = { id: id };

    if (name !== undefined) {
      updates.push('name = @name');
      inputs.name = name;
    }
    if (category !== undefined) {
      updates.push('category = @category');
      inputs.category = category;
    }
    if (type !== undefined) {
      updates.push('type = @type');
      inputs.type = type;
    }
    if (brand !== undefined) {
      updates.push('brand = @brand');
      inputs.brand = brand;
    }
    if (size !== undefined) {
      updates.push('size = @size');
      inputs.size = size;
    }
    if (color !== undefined) {
      updates.push('color = @color');
      inputs.color = color;
    }
    if (quantity !== undefined) {
      updates.push('quantity = @quantity');
      inputs.quantity = parseInt(quantity) || 0;
    }
    if (costPrice !== undefined) {
      updates.push('cost_price = @costPrice');
      inputs.costPrice = parseFloat(costPrice) || 0;
    }
    if (sellingPrice !== undefined) {
      updates.push('selling_price = @sellingPrice');
      inputs.sellingPrice = parseFloat(sellingPrice) || 0;
    }
    if (sku !== undefined) {
      updates.push('sku = @sku');
      inputs.sku = sku;
    }
    if (season !== undefined) {
      updates.push('season = @season');
      inputs.season = season;
    }
    if (notes !== undefined) {
      updates.push('notes = @notes');
      inputs.notes = notes;
    }
    if (image !== undefined) {
      updates.push('image = @image');
      inputs.image = image;
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updates.push('updatedAt = GETDATE()');

    await runQuery(
      `UPDATE products SET ${updates.join(', ')} WHERE id = @id`,
      inputs
    );

    const updatedProduct = await getOne(`
      SELECT
        id, name, category, type, brand, size, color, quantity,
        cost_price, selling_price, sku, season, notes, image,
        createdAt, updatedAt
      FROM products
      WHERE id = @id
    `, { id: id });

    res.json(mapProduct(updatedProduct));
  } catch (error) {
    console.error('Error updating product:', error);

    if (error.message.includes('Violation of UNIQUE KEY constraint')) {
      return res.status(400).json({
        error: 'SKU must be unique',
        message: error.message
      });
    }

    res.status(500).json({
      error: 'Failed to update product',
      message: error.message
    });
  }
});

// DELETE product
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Check if product exists
    const existing = await getOne(
      'SELECT id FROM products WHERE id = @id',
      { id: id }
    );

    if (!existing) {
      return res.status(404).json({ error: 'Product not found' });
    }

    await runQuery(
      'DELETE FROM products WHERE id = @id',
      { id: id }
    );

    res.json({
      success: true,
      message: 'Product deleted successfully',
      id: id
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({
      error: 'Failed to delete product',
      message: error.message
    });
  }
});

module.exports = router;
