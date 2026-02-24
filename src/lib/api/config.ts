/**
 * API Configuration for Main Website
 */

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

if (!apiBaseUrl) {
  throw new Error(
    'NEXT_PUBLIC_API_URL is not configured. Add it to your .env.local file.'
  );
}

export const API_CONFIG = {
  BASE_URL: apiBaseUrl,
  ENDPOINTS: {
    EVENTS: '/api/events',
  },
  TIMEOUT: 15000,
};

export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};