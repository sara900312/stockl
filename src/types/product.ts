export interface Product {
  id: string | number;
  name: string;
  category: 'Men' | 'Women' | 'Kids' | 'Accessories';
  type: string;
  brand: string;
  size: string;
  color: string;
  quantity: number;
  costPrice: number;
  sellingPrice: number;
  sku?: string;
  season: 'Summer' | 'Winter' | 'All-season';
  notes?: string;
  image?: string;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock';

export const getStockStatus = (quantity: number): StockStatus => {
  if (quantity === 0) return 'out-of-stock';
  if (quantity <= 5) return 'low-stock';
  return 'in-stock';
};

export const CATEGORIES = ['Men', 'Women', 'Kids', 'Accessories'] as const;
export const SEASONS = ['Summer', 'Winter', 'All-season'] as const;
export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', '40', '42'] as const;
export const COLORS = [
  { name: 'Black', value: '#000000' },
  { name: 'White', value: '#FFFFFF' },
  { name: 'Navy', value: '#1e3a5f' },
  { name: 'Gray', value: '#6b7280' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Beige', value: '#d4c4a8' },
  { name: 'Brown', value: '#8b4513' },
] as const;
export const TYPES = [
  'T-shirt', 'Shirt', 'Pants', 'Jeans', 'Jacket', 'Dress', 'Skirt', 
  'Sweater', 'Hoodie', 'Coat', 'Shorts', 'Blouse', 'Suit', 'Belt', 
  'Hat', 'Scarf', 'Bag', 'Shoes'
] as const;
