export default function Loading() {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Seriendetails werden geladen...</span>
      <article
        aria-hidden="true"
        className="mx-auto w-full max-w-sm space-y-4 rounded-2xl  bg-white p-5 dark:bg-zinc-800"
      >
        <div className="motion-safe:animate-pulse space-y-4">
          <div className="mx-auto h-7 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="mx-auto h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="mx-auto h-4 w-1/3 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="mx-auto h-48 w-36 rounded-2xl bg-zinc-200 dark:bg-zinc-700" />
          <div className="mx-auto h-8 w-4/5 rounded-2xl bg-zinc-200 dark:bg-zinc-700" />
          <div className="mx-auto h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </article>
    </div>
  );
}