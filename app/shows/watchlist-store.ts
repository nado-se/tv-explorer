import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function getWatchlist() {
  const rows = await sql`SELECT name, show_id as id FROM watchlist ORDER BY id`;
  return rows.map((row) => ({ name: row.name, id: row.id }));
}

export async function addToWatchlist(name: string, id: number) {
  await sql`INSERT INTO watchlist (name, show_id) VALUES (${name}, ${id}) ON CONFLICT DO NOTHING`;
}

export async function deleteFromWatchlist(id: number) {
  await sql`DELETE FROM watchlist WHERE show_id = ${id}`;
}