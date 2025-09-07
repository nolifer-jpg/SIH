import api from './api';

export const biosecurityService = {
  getChecks: async () => {
    try {
      const response = await api.get('/biosecurity/checks');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch checks' 
      };
    }
  },

  createCheck: async (checkData) => {
    try {
      const response = await api.post('/biosecurity/checks', checkData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to create check' 
      };
    }
  },

  updateCheck: async (id, checkData) => {
    try {
      const response = await api.put(`/biosecurity/checks/${id}`, checkData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to update check' 
      };
    }
  }
};
