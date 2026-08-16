import axios from 'axios';
import { API_CONFIG } from './constants';

const axiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach RapidAPI headers when mock data is disabled
axiosInstance.interceptors.request.use(
  (config) => {
    if (!API_CONFIG.USE_MOCK_DATA && API_CONFIG.RAPIDAPI_KEY) {
      config.headers['x-rapidapi-key'] = API_CONFIG.RAPIDAPI_KEY;
      config.headers['x-rapidapi-host'] = API_CONFIG.RAPIDAPI_HOST;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
