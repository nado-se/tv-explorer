export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="flex min-h-48 items-center justify-center"
    >
      <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-5 py-4 text-zinc-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
        <span
          aria-hidden="true"
          className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-gray-600 dark:border-zinc-600 dark:border-t-gray-400"
        />
        <span>Lädt...</span>
      </div>
    </div>
  );
}