import axios from 'axios';

// Get API base URL from environment or fallback to localhost:5000
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all products from backend.
 * Returns response data containing array of products.
 */
export const getProducts = async () => {
  try {
    const response = await api.get('/products');
    // The backend wraps results in: status, results, data: { products }
    return response.data;
  } catch (error) {
    console.error('API Error fetching products:', error);
    throw error.response?.data?.message || 'Failed to fetch products. Please ensure the backend server is running.';
  }
};

export default api;
