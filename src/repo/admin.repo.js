import { pool } from "./pg.repo.js";
export async function listUsers() {
  const { rows } = await pool.query(
    `select id, name, email, role, created_at FROM customer `,
  );
  return rows[0];
}
