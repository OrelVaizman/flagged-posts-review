import axios from "axios";

const API_BASE_URL = "http://localhost:3001/api";

export const httpService = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

httpService.interceptors.request.use(
  (config) => config,
  (error) => {
    return Promise.reject(error);
  }
);

httpService.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Unauthorized access");
    }
    if (error.response?.status === 500) {
      console.error("Server error");
    }
    return Promise.reject(error);
  }
);
