"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/app/lib/auth/client";

export default function AuthStatus() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [error, setError] = useState<string | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setError(null);
    setIsSigningOut(true);

    try {
      const result = await authClient.signOut();
      if (result.error) {
        setError(
          result.error.message ||
            "Abmelden ist fehlgeschlagen. Bitte versuche es erneut.",
        );
        return;
      }

      router.replace("/");
      router.refresh();
    } catch (signOutError) {
      setError(
        signOutError instanceof Error
          ? signOutError.message
          : "Abmelden ist fehlgeschlagen. Bitte versuche es erneut.",
      );
    } finally {
      setIsSigningOut(false);
    }
  }

  if (isPending) {
    return <span className="text-sm text-zinc-500">Sitzung wird geladen …</span>;
  }

  if (!session?.user) {
    return (
      <Link
        href="/auth/login"
        className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
      >
        Anmelden
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="max-w-40 truncate text-sm text-zinc-600">
        {session.user.name || session.user.email}
      </span>
      <button
        type="button"
        onClick={handleSignOut}
        disabled={isSigningOut}
        className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSigningOut ? "Abmelden …" : "Abmelden"}
      </button>
      {error && (
        <p role="alert" className="max-w-48 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
