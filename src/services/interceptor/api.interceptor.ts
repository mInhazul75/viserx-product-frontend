import axios, { type InternalAxiosRequestConfig } from "axios";
import { apiUrl } from "@/config/config";
import { clearToken, getToken, setToken } from "@/lib/token";

type RetryConfig = InternalAxiosRequestConfig & { retried?: boolean };

const config = {
  baseURL: apiUrl,
  headers: { Accept: "application/json" },
};

const api = axios.create(config);
const authApi = axios.create(config);

let refreshing: Promise<void> | null = null;

async function refreshToken(token: string) {
  try {
    const { data } = await api.post("/auth/refresh", null, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setToken(data.data.access_token);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      clearToken();
    }
    throw error;
  }
}

authApi.interceptors.request.use((request) => {
  const token = getToken();
  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }
  return request;
});

authApi.interceptors.response.use(undefined, async (error) => {
  const request = error.config as RetryConfig | undefined;
  const token = getToken();

  if (error.response?.status !== 401 || !request || request.retried || !token) {
    return Promise.reject(error);
  }

  request.retried = true;

  if (request.headers.Authorization === `Bearer ${token}`) {
    refreshing ??= refreshToken(token).finally(() => {
      refreshing = null;
    });
    await refreshing;
  }

  return authApi(request);
});

export { api, authApi };
