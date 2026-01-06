import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Product } from '@/types/product';
import { productsAPI } from '@/services/api';

interface ProductContextType {
  products: Product[];
  loading: boolean;
  error: string | null;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProduct: (id: string | number, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string | number) => Promise<void>;
  getProductById: (id: string | number) => Product | undefined;
  refetch: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch products from backend
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productsAPI.getAll();
      setProducts(data);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to fetch products';
      setError(errorMsg);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load products on mount
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addProduct = useCallback(async (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      const newProduct = await productsAPI.create(productData);
      setProducts(prev => [...prev, newProduct]);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to create product';
      setError(errorMsg);
      throw err;
    }
  }, []);

  const updateProduct = useCallback(async (id: string | number, productData: Partial<Product>) => {
    try {
      setError(null);
      const updatedProduct = await productsAPI.update(id, productData);
      setProducts(prev =>
        prev.map(product =>
          product.id === updatedProduct.id ? updatedProduct : product
        )
      );
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to update product';
      setError(errorMsg);
      throw err;
    }
  }, []);

  const deleteProduct = useCallback(async (id: string | number) => {
    try {
      setError(null);
      await productsAPI.delete(id);
      setProducts(prev => prev.filter(product => product.id !== id));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to delete product';
      setError(errorMsg);
      throw err;
    }
  }, []);

  const getProductById = useCallback((id: string | number) => {
    return products.find(product => product.id === id);
  }, [products]);

  const refetch = useCallback(async () => {
    await fetchProducts();
  }, [fetchProducts]);

  return (
    <ProductContext.Provider value={{ products, loading, error, addProduct, updateProduct, deleteProduct, getProductById, refetch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
