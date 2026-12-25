import type { ApiResponse, Credentials } from "@/types";
import { api, authApi } from "../interceptor/api.interceptor";

class AuthService {
  static async login(credentials: Credentials) {
    const res = await api.post<ApiResponse<{ access_token: string }>>("/auth/login", credentials);
    return res.data.data.access_token;
  }

  static async logout() {
    await authApi.post("/auth/logout");
  }
}

export default AuthService;
