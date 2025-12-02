import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/auth';
import { storage } from '../utils/storage';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [lastError, setLastError] = useState(null);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      setStatus('checking');
      const token = await storage.getToken();
      if (token) {
        const result = await authService.getCurrentUser();
        if (result.success) {
          setUser(result.data);
          setIsAuthenticated(true);
          setLastError(null);
        } else {
          await storage.removeToken();
          setLastError(result);
        }
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setStatus('idle');
      setLoading(false);
    }
  };

  const recordError = (report) => {
    if (!report) return;
    setLastError(report);
  };

  const clearError = () => setLastError(null);

  const signup = async (email, password) => {
    const result = await authService.signup(email, password);
    if (result.success) {
      // After signup, automatically login
      return await login(email, password);
    }
    recordError(result);
    return result;
  };

  const login = async (email, password) => {
    setStatus('authenticating');
    const result = await authService.login(email, password);
    if (result.success) {
      const userResult = await authService.getCurrentUser();
      if (userResult.success) {
        setUser(userResult.data);
        setIsAuthenticated(true);
        setLastError(null);
      } else {
        recordError(userResult);
      }
    } else {
      recordError(result);
    }
    setStatus('idle');
    return result;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setIsAuthenticated(false);
    setLastError(null);
    setStatus('idle');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        status,
        error: lastError,
        clearError,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


