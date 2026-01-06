// API Service for communicating with the backend
// Handles all HTTP requests to the Express backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface RequestOptions extends RequestInit {
  headers?: Record<string, string>;
}

async function fetchAPI<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP Error: ${response.status}`);
  }

  return response.json();
}

// Products API
export const productsAPI = {
  // Get all products
  getAll: () => fetchAPI('/products'),

  // Get product by ID
  getById: (id: string | number) => fetchAPI(`/products/${id}`),

  // Create product
  create: (product: Omit<any, 'id' | 'createdAt' | 'updatedAt'>) =>
    fetchAPI('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    }),

  // Update product
  update: (id: string | number, updates: Record<string, any>) =>
    fetchAPI(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),

  // Delete product
  delete: (id: string | number) =>
    fetchAPI(`/products/${id}`, {
      method: 'DELETE',
    }),
};

// Analytics API
export const analyticsAPI = {
  // Get dashboard statistics
  getStats: () => fetchAPI('/analytics/stats'),

  // Get low stock products
  getLowStock: () => fetchAPI('/analytics/low-stock'),

  // Get category breakdown
  getCategories: () => fetchAPI('/analytics/categories'),

  // Get profit margins
  getMargins: () => fetchAPI('/analytics/margins'),
};

// Health check
export const apiHealth = {
  check: () => fetchAPI('/health').catch(() => ({ status: 'offline' })),
};

export default {
  productsAPI,
  analyticsAPI,
  apiHealth,
};
