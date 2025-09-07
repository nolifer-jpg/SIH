import api from './api';

export const incidentService = {
  getIncidents: async () => {
    try {
      const response = await api.get('/incidents');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to fetch incidents' 
      };
    }
  },

  createIncident: async (incidentData) => {
    try {
      const response = await api.post('/incidents', incidentData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to create incident' 
      };
    }
  },

  updateIncident: async (id, incidentData) => {
    try {
      const response = await api.put(`/incidents/${id}`, incidentData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to update incident' 
      };
    }
  }
};
