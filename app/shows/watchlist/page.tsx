import { Suspense } from "react";
import { neon } from "@neondatabase/serverless";

async function getWatchlist() {
  const sql = neon(process.env.DATABASE_URL!);
  const rows = await sql`SELECT name FROM watchlist ORDER BY id`;
  return rows.map((r) => r.name);
}

async function Watchlist() {
  const watchlist = await getWatchlist();

  return (
    <ul className="flex flex-col flex-wrap gap-2">
      {watchlist.length ? (
        watchlist.map((name) => (
          <li className="rounded-full w-sm border border-gray-300 px-4 py-2 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600" key={name} >
            {name}
          </li>
        ))
      ) : (
        <li className="rounded-full border border-gray-300 px-4 py-2 dark:border-gray-600">
          empty
        </li>
      )}
    </ul>
  );
}

export default function WatchlistPage() {
  return (
    <Suspense
      fallback={
        <ul className="flex flex-col flex-wrap gap-2" aria-busy="true">
          <li className="rounded-full w-sm border border-gray-300 px-4 py-2 dark:border-gray-600">
            Loading watchlist...
          </li>
        </ul>
      }
    >
      <Watchlist />
    </Suspense>
  );
}