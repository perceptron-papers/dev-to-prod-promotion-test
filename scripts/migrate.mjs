import postgres from "postgres";
const url = process.env.DATABASE_URL;
if (!url) throw new Error("Missing DATABASE_URL");
const sql = postgres(url, { max: 1 });
try {
  await sql`CREATE TABLE IF NOT EXISTS notes (
    id serial PRIMARY KEY,
    body text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`;
  console.log("migrate: notes table ready");
} finally {
  await sql.end();
}
