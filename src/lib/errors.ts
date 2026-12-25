import { isAxiosError } from "axios";

type ErrorBody = {
  message?: string;
  errors?: Record<string, string[]>;
};

export function errorMessage(error: unknown) {
  if (isAxiosError<ErrorBody>(error)) {
    if (!error.response) return "Could not reach the server. Please try again.";
    return error.response.data?.message ?? "Something went wrong.";
  }
  return "Something went wrong.";
}

export function fieldErrors(error: unknown): Record<string, string[]> {
  return isAxiosError<ErrorBody>(error) ? (error.response?.data?.errors ?? {}) : {};
}
