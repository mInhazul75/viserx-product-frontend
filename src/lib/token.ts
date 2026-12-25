import { TOKEN_STORE_KEY } from "@/constants/storage";

const listeners = new Set<() => void>();

const notify = () => listeners.forEach((listener) => listener());

export const getToken = () => localStorage.getItem(TOKEN_STORE_KEY);

export function setToken(token: string) {
  localStorage.setItem(TOKEN_STORE_KEY, token);
  notify();
}

export function clearToken() {
  localStorage.removeItem(TOKEN_STORE_KEY);
  notify();
}

export function subscribeToken(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
