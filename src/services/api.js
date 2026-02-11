import axios from 'axios';

// Configurar la URL base del servidor
// Para Expo Go en localhost, usa tu IP local o URL de Replit
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Productos
export const productService = {
  getAllProducts: async () => {
    try {
      const response = await apiClient.get('/products');
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  createProduct: async (formData) => {
    try {
      const response = await apiClient.post('/products', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  updateProduct: async (productId, data) => {
    try {
      const response = await apiClient.put(`/products/${productId}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  deleteProduct: async (productId) => {
    try {
      const response = await apiClient.delete(`/products/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  },
};

// Ventas
export const salesService = {
  recordSale: async (productId, quantity) => {
    try {
      const response = await apiClient.post('/sales', {
        productId,
        quantity,
        saleDate: new Date().toISOString(),
      });
      return response.data;
    } catch (error) {
      console.error('Error recording sale:', error);
      throw error;
    }
  },

  getSaleHistory: async () => {
    try {
      const response = await apiClient.get('/sales');
      return response.data;
    } catch (error) {
      console.error('Error fetching sales history:', error);
      throw error;
    }
  },
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    console.error('API connection failed:', error);
    return null;
  }
};

export default apiClient;
