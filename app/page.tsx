import Link from "next/link";
import RandomButton from "./components/RandomButton";

const tileClassName =
  "flex min-h-28 items-center justify-between rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-base font-medium text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-50 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500";

export default function Home() {
  return (
    <section>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <div className="space-y-6">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            My TV Explorer 👋
          </h1>
          <div className="grid gap-3">
            <Link href="/shows" className={tileClassName}>
              <span>Alle Serien</span>
              <span aria-hidden="true" className="text-zinc-400">→</span>
            </Link>
            <Link href="/shows/watchlist" className={tileClassName}>
              <span>Merkliste</span>
              <span aria-hidden="true" className="text-zinc-400">→</span>
            </Link>
            <RandomButton
              className={`${tileClassName} w-full cursor-pointer text-left`}
              label="Zufällige Serie"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-100 via-slate-100 to-violet-100/70 p-6 sm:min-h-80"
        >
          <div className="absolute -left-12 -top-16 size-56 rounded-full bg-violet-200/50 blur-3xl" />
          <div className="absolute -bottom-20 -right-10 size-64 rounded-full bg-sky-200/50 blur-3xl" />
          <div className="relative w-full max-w-md">
            <div className="rounded-2xl bg-zinc-800 p-2.5 shadow-xl shadow-zinc-900/20">
              <div className="grid aspect-[1.65] grid-cols-3 gap-3 overflow-hidden rounded-xl bg-zinc-950 p-4 sm:gap-4 sm:p-6">
                <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-rose-300 via-orange-300 to-rose-700">
                  <div className="absolute right-2 top-3 size-8 rounded-full bg-amber-100/90 sm:right-3 sm:top-4 sm:size-12" />
                  <div className="absolute -bottom-4 -left-2 h-1/2 w-[130%] -rotate-12 rounded-t-[50%] bg-rose-950/70" />
                  <div className="absolute bottom-0 right-1/4 h-2/5 w-1/4 rounded-t-full bg-orange-950/60" />
                </div>
                <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-indigo-300 via-violet-500 to-indigo-950">
                  <div className="absolute left-1/2 top-1/4 size-12 -translate-x-1/2 rounded-full bg-amber-200/90 sm:size-16" />
                  <div className="absolute -bottom-5 -left-3 h-1/2 w-[140%] rotate-12 rounded-t-[50%] bg-indigo-950/80" />
                  <div className="absolute bottom-0 left-1/3 h-1/3 w-1/4 rounded-t-full bg-violet-950/80" />
                </div>
                <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-teal-200 via-cyan-400 to-sky-800">
                  <div className="absolute -right-4 top-4 size-14 rounded-full border-[6px] border-white/70 sm:size-20 sm:border-8" />
                  <div className="absolute -bottom-3 -left-4 h-1/2 w-[140%] -rotate-6 rounded-t-[50%] bg-teal-950/70" />
                  <div className="absolute bottom-0 right-1/4 h-2/5 w-1/5 rounded-t-full bg-cyan-950/70" />
                </div>
              </div>
            </div>
            <div className="mx-auto h-5 w-16 rounded-b-lg bg-zinc-700 shadow-md" />
            <div className="mx-auto h-2 w-28 rounded-b-full bg-zinc-600" />
          </div>
        </div>
      </div>
    </section>
  );
}
