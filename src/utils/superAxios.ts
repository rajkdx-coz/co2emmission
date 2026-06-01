import axios from "axios";
import { API_URL } from "@/config/variables";

export const superAxios = axios.create({
  baseURL: API_URL || "https://api.example.com",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    // Required for ngrok free tier in browsers (Swagger is same-origin and does not need this)
    "ngrok-skip-browser-warning": "true",
  },
});

superAxios.interceptors.request.use((config) => {
  const envToken = import.meta.env.VITE_PUBLIC_API_TOKEN as string | undefined;
  const storedToken =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("api_token")
      : null;
  const token = storedToken || envToken;

  if (token) {
    config.headers.Authorization = token.startsWith("Bearer ")
      ? token
      : `Bearer ${token}`;
  }

  return config;
}, (error) => Promise.reject(error));

superAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("External API returned 401");
    }
    return Promise.reject(error);
  },
);
