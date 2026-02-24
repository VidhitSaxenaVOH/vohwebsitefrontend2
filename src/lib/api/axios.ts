import axios from "axios";
import { API_CONFIG, getApiUrl } from "./config";

/**
 * Central Axios Instance
 * Used across all API services
 */

const axiosInstance = axios.create({
  baseURL: getApiUrl(""),
  headers: {
    "Content-Type": "application/json",
  },
  timeout: API_CONFIG.TIMEOUT,
});

/**
 * Request Interceptor
 * Attaches auth token when present
 */
axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: unknown) => Promise.reject(error)
);

/**
 * Response Interceptor
 * Central error handling
 */
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        if (typeof window !== "undefined") {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
      }
      const message =
        (error.response?.data as { message?: string })?.message ??
        error.message ??
        "An unexpected error occurred";
      return Promise.reject(new Error(message));
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
