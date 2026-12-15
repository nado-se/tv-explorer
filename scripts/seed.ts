if (process.env.VERCEL_ENV === "production") process.exit(0); // nie auf Prod
// await sql`INSERT INTO watchlist (name) VALUES ('Breaking Bad') ON CONFLICT DO NOTHING`;