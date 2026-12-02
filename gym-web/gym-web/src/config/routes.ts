import type { Role } from "@/types/role";

export const ROUTES = {
  login: "/login",
  home: (role: Role) => `/${role}`,
} as const;

export const COOKIE = { token: "gym_token", role: "gym_role" } as const;
