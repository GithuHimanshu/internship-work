import { z } from "zod";
import { ROLES } from "@/types/role";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const loginResponseSchema = z.object({
  access_token: z.string(),
  user: z.object({ id: z.union([z.string(), z.number()]), full_name: z.string(), role: z.enum(ROLES) }),
});
