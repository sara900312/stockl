/**
 * Maps a single product from database columns to camelCase for frontend
 * Handles uniqueidentifier id type and exact column schema
 */
const mapProduct = (dbProduct) => {
  if (!dbProduct) return null;

  return {
    id: dbProduct.id ? dbProduct.id.toString() : null,
    name: dbProduct.name || null,
    category: dbProduct.category || null,
    type: dbProduct.type || null,
    brand: dbProduct.brand || null,
    size: dbProduct.size || null,
    color: dbProduct.color || null,
    quantity: dbProduct.quantity || 0,
    costPrice: dbProduct.cost_price || 0,
    sellingPrice: dbProduct.selling_price || 0,
    sku: dbProduct.sku || null,
    season: dbProduct.season || null,
    notes: dbProduct.notes || null,
    image: dbProduct.image || null,
    createdAt: dbProduct.createdAt || null,
    updatedAt: dbProduct.updatedAt || null
  };
};

/**
 * Maps an array of products from snake_case to camelCase
 */
const mapProducts = (dbProducts) => {
  if (!dbProducts || !Array.isArray(dbProducts)) return [];
  return dbProducts.map(mapProduct);
};

/**
 * Maps category stats from database to camelCase
 */
const mapCategoryStats = (dbCategory) => {
  if (!dbCategory) return null;

  return {
    category: dbCategory.category,
    count: dbCategory.count,
    totalQuantity: dbCategory.totalQuantity,
    totalValue: dbCategory.totalValue
  };
};

/**
 * Maps an array of category stats
 */
const mapCategoryStatsList = (dbCategories) => {
  if (!dbCategories || !Array.isArray(dbCategories)) return [];
  return dbCategories.map(mapCategoryStats);
};

/**
 * Maps margin analysis from database to camelCase
 */
const mapMarginAnalysis = (dbMargin) => {
  if (!dbMargin) return null;

  return {
    id: dbMargin.id,
    name: dbMargin.name,
    category: dbMargin.category,
    costPrice: dbMargin.costPrice,
    sellingPrice: dbMargin.sellingPrice,
    marginPercent: dbMargin.marginPercent,
    marginAmount: dbMargin.marginAmount
  };
};

/**
 * Maps an array of margin analyses
 */
const mapMarginAnalysisList = (dbMargins) => {
  if (!dbMargins || !Array.isArray(dbMargins)) return [];
  return dbMargins.map(mapMarginAnalysis);
};

/**
 * Maps low stock product from database to camelCase
 */
const mapLowStockProduct = (dbProduct) => {
  if (!dbProduct) return null;

  return {
    id: dbProduct.id,
    name: dbProduct.name,
    category: dbProduct.category,
    quantity: dbProduct.quantity,
    sellingPrice: dbProduct.selling_price
  };
};

/**
 * Maps an array of low stock products
 */
const mapLowStockProducts = (dbProducts) => {
  if (!dbProducts || !Array.isArray(dbProducts)) return [];
  return dbProducts.map(mapLowStockProduct);
};

module.exports = {
  mapProduct,
  mapProducts,
  mapCategoryStats,
  mapCategoryStatsList,
  mapMarginAnalysis,
  mapMarginAnalysisList,
  mapLowStockProduct,
  mapLowStockProducts
};
