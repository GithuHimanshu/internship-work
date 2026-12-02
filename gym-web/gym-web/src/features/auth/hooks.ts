import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { COOKIE, ROUTES } from "@/config/routes";
import { clearCookie, setCookie } from "@/lib/cookies";
import { authApi } from "./api";

export const useLogin = () => {
  const router = useRouter();
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ access_token, user }) => {
      setCookie(COOKIE.token, access_token);
      setCookie(COOKIE.role, user.role);
      router.replace(ROUTES.home(user.role));
    },
  });
};

export const useLogout = () => {
  const router = useRouter();
  return () => {
    clearCookie(COOKIE.token);
    clearCookie(COOKIE.role);
    router.replace(ROUTES.login);
  };
};
