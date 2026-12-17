import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth/server";

type AuthFormProps = {
  error?: string;
};

export default function AuthForm({ error }: AuthFormProps) {
  async function login(formData: FormData) {
    "use server";

    const email = formData.get("email");
    const password = formData.get("password");
    if (
      typeof email !== "string" ||
      !email ||
      typeof password !== "string" ||
      !password
    ) {
      redirect("/auth/login?error=login");
    }
    

    let failed = false;
    try {
      const result = await auth.signIn.email({ email, password });
      failed = Boolean(result.error);
    } catch {
      failed = true;
    }

    if (failed) {
      redirect("/auth/login?error=login");
    }

    redirect("/shows/watchlist");
  }

  return (
    <form action={login} className="space-y-5">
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

      <button
        type="submit"
        className="w-full rounded-xl bg-zinc-900 px-4 py-3 font-medium text-white transition hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
      >
        Anmelden
      </button>

      <p className="text-center text-sm text-zinc-500">
        Noch kein Konto?{" "}
        <Link
          href="/auth/register"
          className="font-medium text-violet-700 underline-offset-4 hover:underline"
        >
          Jetzt registrieren
        </Link>
      </p>
    </form>
  );
}
