import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import AuthStatus from "./components/AuthStatus";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TV Explorer",
  description: "Serien entdecken und merken.",
};

export const instant = false;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-zinc-50 font-sans text-zinc-900">
        <header className="border-b border-zinc-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link
              href="/"
              className="text-base font-semibold tracking-tight text-zinc-800 hover:text-zinc-600"
            >
              TV Explorer
            </Link>
            <AuthStatus />
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
          {children}
        </main>
      </body>
    </html>
  );
}
