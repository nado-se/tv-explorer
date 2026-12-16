"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth/client";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      const result =
        mode === "register"
          ? await authClient.signUp.email({ name, email, password })
          : await authClient.signIn.email({ email, password });
      if (result.error) {
        setError(
          result.error.message ??
            (mode === "register"
              ? "Die Registrierung ist fehlgeschlagen. Bitte versuche es erneut."
              : "Die Anmeldung ist fehlgeschlagen. Bitte versuche es erneut."),
        );
        return;
      }

      if (mode === "register") {
        const { data: session, error: sessionError } =
          await authClient.getSession();
        if (sessionError) {
          setError(
            sessionError.message ??
              "Die Sitzung konnte nicht geprüft werden. Bitte versuche es erneut.",
          );
          return;
        }
        if (!session?.user) {
          setSuccess(
            "Dein Konto wurde erstellt. Prüfe dein Postfach auf eine mögliche Bestätigungs-E-Mail und melde dich anschließend an.",
          );
          return;
        }
      }

      router.replace(mode === "login" ? "/shows/watchlist" : "/shows");
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : mode === "register"
            ? "Die Registrierung ist fehlgeschlagen. Bitte versuche es erneut."
            : "Die Anmeldung ist fehlgeschlagen. Bitte versuche es erneut.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {mode === "register" && (
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-zinc-700"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
          />
        </div>
      )}

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-zinc-700"
        >
          E-Mail-Adresse
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-zinc-700"
        >
          Passwort
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={mode === "register" ? 8 : undefined}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {success && (
        <p
          role="status"
          className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-zinc-900 px-4 py-3 font-medium text-white transition hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting
          ? mode === "register"
            ? "Konto wird erstellt …"
            : "Anmeldung läuft …"
          : mode === "register"
            ? "Konto erstellen"
            : "Anmelden"}
      </button>

      <p className="text-center text-sm text-zinc-500">
        {mode === "register" ? "Schon ein Konto?" : "Noch kein Konto?"}{" "}
        <Link
          href={mode === "register" ? "/auth/login" : "/auth/register"}
          className="font-medium text-violet-700 underline-offset-4 hover:underline"
        >
          {mode === "register" ? "Anmelden" : "Jetzt registrieren"}
        </Link>
      </p>
    </form>
  );
}
