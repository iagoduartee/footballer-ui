import axios from "axios";
import { getRequestContextHeaders } from "@/core/api/request-context";
import { normalizeApiError } from "@/core/api/errors";

const baseURL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export const httpClient = axios.create({
  baseURL,
  timeout: 10000,
});

httpClient.interceptors.request.use((config) => {
  config.headers = {
    ...config.headers,
    ...getRequestContextHeaders(),
  };

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error)),
);
