import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Header from "@/components/header";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: "VISER X product showcase",
  description: "Browse VISER X products by category",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <ReactQueryProvider>
          <Header />
          <main className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">{children}</main>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
