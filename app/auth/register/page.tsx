import AuthForm from "../AuthForm";

export default function RegisterPage() {
  return (
    <section className="mx-auto max-w-md">
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7 space-y-2">
          <p className="text-sm font-medium text-violet-700">TV Explorer</p>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Konto erstellen
          </h1>
          <p className="text-sm leading-6 text-zinc-600">
            Registriere dich, um Serien zu entdecken und deine Merkliste zu
            speichern.
          </p>
        </div>

        <AuthForm mode="register" />
      </div>
    </section>
  );
}
