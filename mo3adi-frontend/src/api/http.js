import axios from "axios";
import { getAccessToken } from "../utils/authStorage";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://gl8ghn40-8000.euw.devtunnels.ms/api/auth/verify/";

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

http.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
