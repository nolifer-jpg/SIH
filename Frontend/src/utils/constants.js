export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const USER_ROLES = {
  FARMER: 'farmer',
  VET: 'vet', 
  ADMIN: 'admin'
};

export const BIOSECURITY_TYPES = {
  PIG: 'pig',
  POULTRY: 'poultry'
};

export const INCIDENT_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved'
};

export const COMPLIANCE_THRESHOLDS = {
  EXCELLENT: 90,
  GOOD: 75,
  FAIR: 60,
  POOR: 0
};

export const ALERT_TYPES = {
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  INFO: 'info'
};
