import api from './api';

export const farmService = {
  getFarms: async () => {
    try {
      const response = await api.get('/farms');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch farms' 
      };
    }
  },

  createFarm: async (farmData) => {
    try {
      const response = await api.post('/farms', farmData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to create farm' 
      };
    }
  },

  updateFarm: async (id, farmData) => {
    try {
      const response = await api.put(`/farms/${id}`, farmData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to update farm' 
      };
    }
  }
};
