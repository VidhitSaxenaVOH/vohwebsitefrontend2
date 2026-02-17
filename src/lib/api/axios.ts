import axios from "axios";
import { getApiUrl } from "./config";

/**
 * Central Axios Instance
 * Used across all API services
 */

const axiosInstance = axios.create({
  baseURL: getApiUrl(""), // Automatically uses NEXT_PUBLIC_API_URL
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000, // 15 sec timeout (safe default)
});

/**
 * Request Interceptor
 * (Good place for auth token in future)
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Example: attach token later
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Central error handling
 */
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("❌ API Error:", error.response.data);
      console.error("📍 Status:", error.response.status);
    } else if (error.request) {
      console.error("❌ Network Error:", error.message);
    } else {
      console.error("❌ Unknown Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
