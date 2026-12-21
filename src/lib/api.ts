import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
  timeout: 20_000,
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  config.headers.set("X-Correlation-ID", crypto.randomUUID());
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const detail = error.response?.data?.message ?? error.message;
      return Promise.reject(new Error(String(detail)));
    }
    return Promise.reject(error);
  }
);