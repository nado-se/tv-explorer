import { watchlist } from "../watchlist-store";
import { neon } from "@neondatabase/serverless";

export default async function WatchlistPage() {
  const sql = neon(process.env.DATABASE_URL!);
  const rows = await sql`SELECT name FROM watchlist ORDER BY id`;

  return (
    <ul className="flex flex-col flex-wrap gap-2">
      {rows.length ? (
        rows.map((r) => (
          <li className="rounded-full w-sm border border-gray-300 px-4 py-2 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600" key={r.name} >
            {r.name}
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