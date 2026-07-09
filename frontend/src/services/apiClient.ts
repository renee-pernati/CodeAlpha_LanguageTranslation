import axios, { type AxiosInstance, AxiosError } from "axios";
import { API_BASE_URL } from "@/constants";
import type { ApiErrorPayload } from "@/types";

export class ApiClientError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "ApiClientError";
    this.statusCode = statusCode;
  }
}

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorPayload>) => {
    if (error.response) {
      const payload = error.response.data;
      const message =
        (payload && "message" in payload && payload.message) ||
        "Something went wrong while talking to the translation service.";
      return Promise.reject(new ApiClientError(message, error.response.status));
    }

    if (error.request) {
      return Promise.reject(
        new ApiClientError(
          "Couldn't reach the LinguaFlow AI server. Check your connection and try again.",
          0
        )
      );
    }

    return Promise.reject(new ApiClientError(error.message, 0));
  }
);

export default apiClient;
