/** Client-side cookie helpers. Prefer httpOnly cookies set by the backend once auth is ready. */
export const getCookie = (name: string): string | null =>
  typeof document === "undefined"
    ? null
    : document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))?.split("=")[1] ?? null;

export const setCookie = (name: string, value: string, days = 7) => {
  document.cookie = `${name}=${value}; path=/; max-age=${days * 86400}; samesite=lax`;
};

export const clearCookie = (name: string) => {
  document.cookie = `${name}=; path=/; max-age=0`;
};
