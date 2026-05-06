import pg from "pg";

const { Pool } = pg;

export async function getDatabaseTime() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("Missing required configuration: DATABASE_URL");
  }

  const pool = new Pool({ connectionString: databaseUrl });

  try {
    const result = await pool.query("select now() as now");
    return result.rows[0].now;
  } finally {
    await pool.end();
  }
}
