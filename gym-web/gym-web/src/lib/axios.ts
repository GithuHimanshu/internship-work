import axios, { AxiosError } from "axios";
import { env } from "@/config/env";
import { COOKIE, ROUTES } from "@/config/routes";
import { clearCookie, getCookie } from "@/lib/cookies";
import type { ApiErrorBody } from "@/types/api";

/** Normalised error thrown by every API call. */
export class ApiError extends Error {
  constructor(message: string, public status?: number, public code?: string) {
    super(message);
  }
}

export const http = axios.create({ baseURL: env.apiUrl, timeout: 15_000 });

http.interceptors.request.use((config) => {
  const token = getCookie(COOKIE.token);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (error: AxiosError<ApiErrorBody>) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      clearCookie(COOKIE.token);
      clearCookie(COOKIE.role);
      window.location.assign(ROUTES.login);
    }
    const body = error.response?.data?.error;
    return Promise.reject(
      new ApiError(body?.message ?? "Something went wrong. Try again.", error.response?.status, body?.code),
    );
  },
);
