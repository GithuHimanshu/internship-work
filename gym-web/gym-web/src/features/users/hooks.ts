import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Role } from "@/types/role";
import { usersApi } from "./api";

export const userKeys = {
  all: ["users"] as const,
  list: (role?: Role) => [...userKeys.all, "list", role ?? "all"] as const,
};

export const useUsers = (role?: Role) =>
  useQuery({ queryKey: userKeys.list(role), queryFn: () => usersApi.list(role) });

export const useCreateUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: usersApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: userKeys.all }),
  });
};
