"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth, useLogin } from "@/hook/useAuth";
import { errorMessage } from "@/lib/errors";

export default function LoginPage() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const login = useLogin();

  useEffect(() => {
    if (isLoggedIn) router.replace("/user/dashboard");
  }, [isLoggedIn, router]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    login.mutate({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
  }

  return (
    <div className="mx-auto max-w-sm pt-16">
      <h1 className="mb-6 text-2xl font-bold">Log in</h1>

      <form method="post" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className="input" />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="input"
          />
        </div>

        {login.isError && (
          <p role="alert" className="text-sm text-danger">
            {errorMessage(login.error)}
          </p>
        )}

        <button type="submit" className="btn btn-primary w-full" disabled={login.isPending}>
          {login.isPending ? "Logging in..." : "Log in"}
        </button>
      </form>
    </div>
  );
}
