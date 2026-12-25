import { pool } from "./pg.repo.js";

export async function findByEmail(emial) {
  const { rows } = await pool.query(
    `SELECT * FROM customer WHERE email = $1`,
    [emial],
  );
  return rows[0];
}
