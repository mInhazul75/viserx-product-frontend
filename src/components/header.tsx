"use client";

import Link from "next/link";
import { useAuth, useLogout } from "@/hook/useAuth";

export default function Header() {
  const { isReady, isLoggedIn } = useAuth();
  const logout = useLogout();

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          VISER <span className="text-brand">X</span>
        </Link>

        {isReady && (
          <nav className="flex items-center gap-5 text-sm font-semibold">
            {isLoggedIn ? (
              <>
                <Link href="/user/dashboard" className="hover:text-brand">
                  Dashboard
                </Link>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={logout.isPending}
                  onClick={() => logout.mutate()}
                >
                  Log out
                </button>
              </>
            ) : (
              <Link href="/user/login" className="btn btn-primary">
                Log in
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
