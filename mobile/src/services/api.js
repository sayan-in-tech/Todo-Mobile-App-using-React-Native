import axios from 'axios';
import { storage } from '../utils/storage';
import { logError, createErrorReport } from '../utils/errorHandler';

// Change this to your backend URL
// For Android emulator: http://10.0.2.2:8000
// For iOS simulator: http://localhost:8000
// For physical device: http://YOUR_COMPUTER_IP:8000
// Using your LAN IP so Expo Go on your phone can reach the backend:
const API_BASE_URL = 'http://192.168.1.105:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await storage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    config.metadata = {
      start: Date.now(),
      url: `${config.baseURL || ''}${config.url}`,
      method: config.method?.toUpperCase(),
    };
    return config;
  },
  (error) => {
    const report = createErrorReport(error, 'api.request', 'Failed to prepare request');
    logError(report);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    if (response.config?.metadata) {
      const duration = Date.now() - response.config.metadata.start;
      console.info(
        `[API] ${response.config.metadata.method} ${response.config.metadata.url} -> ${response.status} (${duration}ms)`
      );
    }
    return response;
  },
  async (error) => {
    if (error.response?.status === 401) {
      await storage.removeToken();
    }
    const report = createErrorReport(
      error,
      `api.response.${error.config?.url || 'unknown'}`,
      'Request failed'
    );
    logError(report, { method: error.config?.method });
    return Promise.reject(error);
  }
);

export default api;


