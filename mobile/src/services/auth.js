import api from './api';
import { storage } from '../utils/storage';
import { createErrorReport, logError } from '../utils/errorHandler';

export const authService = {
  async signup(email, password) {
    try {
      const response = await api.post('/api/auth/signup', {
        email,
        password,
      });
      return { success: true, data: response.data };
    } catch (error) {
      const report = createErrorReport(error, 'authService.signup', 'Signup failed');
      logError(report, { email });
      return report;
    }
  },

  async login(email, password) {
    try {
      // OAuth2PasswordRequestForm expects form data with 'username' field
      const formData = `username=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
      const response = await api.post(
        '/api/auth/login',
        formData,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );
      
      const { access_token } = response.data;
      await storage.setToken(access_token);
      
      return { success: true, token: access_token };
    } catch (error) {
      const report = createErrorReport(error, 'authService.login', 'Login failed');
      logError(report, { email });
      return report;
    }
  },

  async logout() {
    await storage.removeToken();
  },

  async getCurrentUser() {
    try {
      const response = await api.get('/api/users/me');
      return { success: true, data: response.data };
    } catch (error) {
      const report = createErrorReport(error, 'authService.getCurrentUser', 'Failed to get user');
      logError(report);
      return report;
    }
  },
};
