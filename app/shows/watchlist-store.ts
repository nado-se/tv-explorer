import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function getWatchlist() {
  const rows = await sql`SELECT name FROM watchlist ORDER BY id`;
  return rows.map((row) => row.name);
}

export async function addToWatchlist(name: string) {
  await sql`INSERT INTO watchlist (name) VALUES (${name}) ON CONFLICT DO NOTHING`;
}

export async function deleteFromWatchlist(name: string) {
  await sql`DELETE FROM watchlist WHERE name = ${name}`;
}