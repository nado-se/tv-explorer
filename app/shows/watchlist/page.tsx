import { neon } from "@neondatabase/serverless";

async function getWatchlist() {
  const sql = neon(process.env.DATABASE_URL!);
  const rows = await sql`SELECT name FROM watchlist ORDER BY id`;
  return rows.map((r) => r.name);
}


export default async function WatchlistPage() {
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