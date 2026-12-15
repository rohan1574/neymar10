export const API_CONFIG = {
  // Toggle this to false when you want to connect to a real backend / RapidAPI service
  USE_MOCK_DATA: true,
  
  // Timeout for Axios requests in ms
  TIMEOUT: 10000,

  // Replace with your RapidAPI configurations when USE_MOCK_DATA is false
  RAPIDAPI_KEY: '',
  RAPIDAPI_HOST: 'api-sports.p.rapidapi.com',
  BASE_URL: 'https://v3.football.api-sports.io',
};

export const REFRESH_INTERVALS = {
  // Auto-refresh live matches every 10 seconds
  LIVE_MATCHES: 10000,
};
