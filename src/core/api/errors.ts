import axios from "axios";
import { translateApiErrorMessage } from "@/core/api/translate-api-error";

export class ApiError extends Error {
  status?: number;
  code?: string;
  details?: unknown;

  constructor(message: string, status?: number, details?: unknown, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function normalizeApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const rawMessage =
      (error.response?.data as { message?: string } | undefined)?.message ||
      error.message ||
      "Unexpected API error";

    return new ApiError(
      translateApiErrorMessage(rawMessage),
      error.response?.status,
      error.response?.data,
      error.code,
    );
  }

  if (error instanceof Error) {
    return new ApiError(translateApiErrorMessage(error.message));
  }

  return new ApiError(translateApiErrorMessage("Unknown error"));
}

export function isAmbiguousApiFailure(error: unknown): boolean {
  if (!(error instanceof ApiError)) {
    return false;
  }

  if (error.status !== undefined) {
    return false;
  }

  return (
    error.code === "ECONNABORTED" ||
    error.code === "ERR_NETWORK" ||
    error.code === "ETIMEDOUT"
  );
}
