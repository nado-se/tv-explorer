import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function getWatchlist(userId: string) {
  const rows = await sql`SELECT name, show_id as id FROM watchlist WHERE user_id = ${userId} ORDER BY id`;
  return rows.map((row) => ({ name: row.name, id: row.id }));
}

export async function addToWatchlist(name: string, id: number, userId: string) {
  await sql`INSERT INTO watchlist (name, show_id, user_id) VALUES (${name}, ${id}, ${userId}) ON CONFLICT DO NOTHING`;
}

export async function deleteFromWatchlist(id: number) {
  await sql`DELETE FROM watchlist WHERE show_id = ${id}`;
}