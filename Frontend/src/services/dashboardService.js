import api from './api';

export const dashboardService = {
  getDashboardData: async () => {
    try {
      const response = await api.get('/dashboard');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch dashboard data' 
      };
    }
  }
};
