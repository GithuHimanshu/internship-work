/** Mirrors the backend's common error response format. */
export interface ApiErrorBody {
  error: { code: string; message: string; details?: unknown };
}
