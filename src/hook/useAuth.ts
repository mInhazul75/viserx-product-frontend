import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";
import { clearToken, getToken, setToken, subscribeToken } from "@/lib/token";
import AuthService from "@/services/api/AuthService";

export function useAuth() {
  const token = useSyncExternalStore(subscribeToken, getToken, () => undefined);

  return { isReady: token !== undefined, isLoggedIn: Boolean(token) };
}

export function useLogin() {
  return useMutation({ mutationFn: AuthService.login, onSuccess: setToken });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AuthService.logout,
    onSettled: () => {
      clearToken();
      queryClient.clear();
    },
  });
}
