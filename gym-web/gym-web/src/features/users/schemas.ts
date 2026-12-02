import { z } from "zod";
import { ROLES } from "@/types/role";

export const userSchema = z.object({
  id: z.union([z.string(), z.number()]).transform(String),
  full_name: z.string(),
  email: z.string().email(),
  phone: z.string().nullable().optional(),
  role: z.enum(ROLES),
  is_active: z.boolean().default(true),
  created_at: z.string(),
});

export const usersSchema = z.array(userSchema);

export const createUserSchema = z.object({
  full_name: z.string().min(2, "Enter the full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().regex(/^\d{10}$/, "Enter a 10-digit phone number").optional().or(z.literal("")),
  role: z.enum(ROLES),
});
