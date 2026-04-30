/**
 * API Configuration and HTTP Client
 * Provides centralized API communication with comprehensive logging
 */

import axios from 'axios';

// Dynamically use the current domain as the API base URL
// This allows the app to work on any domain without rebuilding
// const API_BASE_URL = window.location.origin;
export const API_BASE_URL = "https://otpverify.com.ng"
export const STORAGE_URL = `${API_BASE_URL}/storage/app/public`;
export const AUTH_EXPIRED_EVENT = 'auth-expired';

let hasHandledAuthExpiry = false;


// Log the current base URL for debugging
console.log('API Base URL:', API_BASE_URL);

// Log levels
const LOG_LEVELS = {
  INFO: 'INFO', 
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
  WARNING: 'WARNING'
};

/**
 * Comprehensive logger for API requests and responses
 */
class APILogger {
  static log(level, message, data = null) {
    const timestamp = new Date().toISOString();
    const logStyle = {
      [LOG_LEVELS.INFO]: 'color: #3b82f6',
      [LOG_LEVELS.SUCCESS]: 'color: #10b981',
      [LOG_LEVELS.ERROR]: 'color: #ef4444',
      [LOG_LEVELS.WARNING]: 'color: #f59e0b'
    };

    console.log(
      `%c[${timestamp}] [${level}] ${message}`,
      logStyle[level] || 'color: #6b7280'
    );

    if (data) {
      console.log(data);
    }
  }

  static logRequest(method, url, data = null) {
    this.log(LOG_LEVELS.INFO, `API Request: ${method} ${url}`, data);
  }

  static logResponse(method, url, response) {
    this.log(LOG_LEVELS.SUCCESS, `API Response: ${method} ${url}`, response);
  }

  static logError(method, url, error) {
    this.log(LOG_LEVELS.ERROR, `API Error: ${method} ${url}`, {
      message: error.message,
      status: error.status,
      data: error.data
    });
  }
}

/**
 * Custom API Error class
 */
class APIError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Create axios instance with base configuration
 */
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Request interceptor for logging and adding auth token
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // If data is FormData, remove Content-Type header to let axios set it automatically
    // This ensures proper multipart/form-data boundary is set
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    // Log request
    APILogger.logRequest(
      config.method.toUpperCase(),
      config.url,
      config.data instanceof FormData ? 'FormData' : config.data
    );

    return config;
  },
  (error) => {
    APILogger.logError('REQUEST', error.config?.url || 'Unknown', error);
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for logging and error handling
 */
axiosInstance.interceptors.response.use(
  (response) => {
    // Log successful response
    APILogger.logResponse(
      response.config.method.toUpperCase(),
      response.config.url,
      response.data
    );

    return response.data;
  },
  (error) => {
    const method = error.config?.method?.toUpperCase() || 'UNKNOWN';
    const url = error.config?.url || 'Unknown';

    if (error.response) {
      const responseMessage =
        error.response.data?.message || error.response.data?.error || '';

      // Server responded with error status
      const apiError = new APIError(
        responseMessage || error.data?.message || error?.response?.data?.error || 'Request failed',
        error.response.status,
        error.response.data
      );

      if (
        error.response.status === 401 &&
        typeof responseMessage === 'string' &&
        responseMessage.toLowerCase().includes('unauthenticated') &&
        !hasHandledAuthExpiry
      ) {
        hasHandledAuthExpiry = true;
        window.dispatchEvent(
          new CustomEvent(AUTH_EXPIRED_EVENT, {
            detail: {
              status: error.response.status,
              message: responseMessage,
              url
            }
          })
        );
      }

      if (error.response.status === 403) {
        window.dispatchEvent(new CustomEvent("api-access-denied"));
      }

      APILogger.logError(method, url, apiError);
      return Promise.reject(apiError);
    } else if (error.request) {
      // Request made but no response received
      const apiError = new APIError(
        'No response from server',
        0,
        null
      );

      APILogger.logError(method, url, apiError);
      return Promise.reject(apiError);
    } else {
      // Error setting up request
      const apiError = new APIError(
        error.message || 'Network error occurred',
        0,
        null
      );

      APILogger.logError(method, url, apiError);
      return Promise.reject(apiError);
    }
  }
);

/**
 * HTTP Client wrapper for axios instance
 */
class APIClient {
  /**
   * GET request
   */
  async get(endpoint, config = {}) {
    return axiosInstance.get(endpoint, config);
  }

  /**
   * POST request
   */
  async post(endpoint, data, config = {}) {
    return axiosInstance.post(endpoint, data, config);
  }

  /**
   * PUT request
   */
  async put(endpoint, data, config = {}) {
    return axiosInstance.put(endpoint, data, config);
  }

  /**
   * PATCH request
   */
  async patch(endpoint, data, config = {}) {
    return axiosInstance.patch(endpoint, data, config);
  }

  /**
   * DELETE request
   */
  async delete(endpoint, config = {}) {
    return axiosInstance.delete(endpoint, config);
  }
}

// Create and export API client instance
const apiClient = new APIClient();

export { apiClient, APIError, APILogger, axiosInstance };
