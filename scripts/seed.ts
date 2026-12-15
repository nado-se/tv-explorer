import { neon } from "@neondatabase/serverless";

if (process.env.VERCEL_ENV === "production") process.exit(0);

const sql = neon(process.env.DATABASE_URL!);

async function runSeed() {
    await sql`INSERT INTO watchlist (name, show_id) VALUES ('Breaking Bad', 169) ON CONFLICT DO NOTHING`;
}

runSeed();