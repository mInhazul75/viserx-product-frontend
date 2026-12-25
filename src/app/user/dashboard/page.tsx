"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ProductManager from "@/components/product/product-manager";
import { useAuth } from "@/hook/useAuth";

export default function DashboardPage() {
  const router = useRouter();
  const { isReady, isLoggedIn } = useAuth();

  useEffect(() => {
    if (isReady && !isLoggedIn) router.replace("/user/login");
  }, [isReady, isLoggedIn, router]);

  return isLoggedIn ? <ProductManager /> : null;
}
