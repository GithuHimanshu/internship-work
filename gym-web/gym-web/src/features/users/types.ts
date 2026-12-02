import type { z } from "zod";
import type { createUserSchema, userSchema } from "./schemas";

export type User = z.infer<typeof userSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
