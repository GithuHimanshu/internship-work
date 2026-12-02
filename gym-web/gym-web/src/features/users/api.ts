import { http } from "@/lib/axios";
import type { Role } from "@/types/role";
import { usersSchema, userSchema } from "./schemas";
import type { CreateUserInput } from "./types";

export const usersApi = {
  list: async (role?: Role) => {
    const { data } = await http.get("/users", { params: { role } });
    return usersSchema.parse(data);
  },
  create: async (input: CreateUserInput) => {
    const { data } = await http.post("/users", input);
    return userSchema.parse(data);
  },
};
