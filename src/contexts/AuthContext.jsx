import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiClient, APIError, AUTH_EXPIRED_EVENT } from '../lib/api';

const AuthContext = createContext(null);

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

  const logout = useCallback((options = {}) => {
    const { redirectToLogin = false } = options;

    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setUser(null);
    setIsAuthenticated(false);
    setLoading(false);

    if (redirectToLogin && window.location.pathname !== '/login') {
      window.location.replace('/login');
    }
  }, []);

  // Check for existing session on mount
  useEffect(() => {
    const userData = localStorage.getItem('user_data');
    const token = localStorage.getItem('auth_token');

    if (token && userData && token !== 'undefined' && userData !== 'undefined') {
      try {
        const parsedUser = JSON.parse(userData);
        if (parsedUser) {
          setUser(parsedUser);
          setIsAuthenticated(true);
        } else {
          logout();
        }
      } catch (error) {
        console.error('Failed to parse user data:', error);
        logout();
      }
    } else {
      // Clear invalid or missing session data
      logout();
    }
    setLoading(false);
  }, [logout]);

  useEffect(() => {
    const handleAuthExpired = () => {
      logout({ redirectToLogin: true });
    };

    window.addEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired);

    return () => {
      window.removeEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired);
    };
  }, [logout]);

  const login = async (credentials) => {
    try {
      setLoading(true);
      
      const response = await apiClient.post('/auth/login', {
        email: credentials.email,
        password: credentials.password
      });

      // Extract token and user data from response
      const { access_token, user } = response || {};

      if (!access_token || !user) {
        const errorMessage = response?.message || response?.error || 'Invalid credentials';
        return { success: false, error: errorMessage };
      }

      // Save token and user data to localStorage
      localStorage.setItem('auth_token', access_token);
      localStorage.setItem('user_data', JSON.stringify(user));

      setUser(user);
      setIsAuthenticated(true);
      
      return { success: true, user, message: response.message };
    } catch (error) {
      const errorMessage = error instanceof APIError 
        ? error.message 
        : 'Login failed. Please check your connection.';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      
      const response = await apiClient.post('/auth/register', {
        full_name: userData.full_name,
        email: userData.email,
        phone_number: userData.phone_number,
        password: userData.password,
        password_confirmation: userData.password_confirmation,
        ...(userData.refer_by && { refer_by: userData.refer_by })
      });

      // Extract token and user data from response
      const { access_token, user } = response || {};

      if (!access_token || !user) {
        const errorMessage = response?.message || response?.error || 'Registration failed';
        return { success: false, error: errorMessage };
      }

      // Save token and user data to localStorage
      localStorage.setItem('auth_token', access_token);
      localStorage.setItem('user_data', JSON.stringify(user));

      setUser(user);
      setIsAuthenticated(true);
      
      return { success: true, user, message: response.message };
    } catch (error) {
      const errorMessage = error instanceof APIError 
        ? error.message 
        : 'Registration failed. Please check your connection.';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const sendPasswordResetOtp = async (email) => {
    try {
      const response = await apiClient.post('/auth/password/otp/send', { email });
      return { success: true, message: response.message };
    } catch (error) {
      const errorMessage = error instanceof APIError 
        ? error.message 
        : 'Failed to send OTP. Please check your connection.';
      return { success: false, error: errorMessage };
    }
  };

  const resetPassword = async (resetData) => {
    try {
      const response = await apiClient.post('/auth/password/otp/reset', {
        email: resetData.email,
        password: resetData.password,
        password_confirmation: resetData.password_confirmation,
        otp: resetData.otp
      });
      
      return { success: true, message: response.message };
    } catch (error) {
      const errorMessage = error instanceof APIError 
        ? error.message 
        : 'Failed to reset password. Please check your connection.';
      return { success: false, error: errorMessage };
    }
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('user_data', JSON.stringify(userData));
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateUser,
    sendPasswordResetOtp,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
