import { http } from "@/lib/axios";
import { loginResponseSchema, type LoginInput } from "./schemas";

export const authApi = {
  login: async (input: LoginInput) => {
    const { data } = await http.post("/auth/login", input);
    return loginResponseSchema.parse(data);
  },
};
