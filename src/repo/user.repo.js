import { pool } from "./pg.repo.js";

export async function findByEmail(emial) {
  const { rows } = await pool.query(`SELECT * FROM customer WHERE email = $1`, [
    emial,
  ]);
  return rows[0];
}

export async function register(name, email, password) {
  console.log("repo: ", name);
  const { rows } = await pool.query(
    `INSERT INTO customer (name , email, password) VALUES ($1,$2,$3) 
     RETURNING id, name, email, role, created_at`,
    [name, email, password],
  );
  return rows[0];
}

export async function getMe(id) {
  const { rows } = await pool.query(
    `SELECT id, name , email, role, created_at FROM customer WHERE id = $1`,
    [id],
  );
  return rows[0];
}

export async function listUsers() {
  const { rows } = await pool.query(
    `select id, name, email, role, created_at FROM customer `,
  );
  return rows;
}

export async function isRevoked(id) {
  const { rowCount } = await pool.query(
    `select 1 from revoked_token where jti = $1`,
    [id],
  );
  return rowCount > 0;
}

export async function revokeToken(jti, expireAt) {
  await pool.query(
    `INSERT INTO revoked_token (jti, expire_at) VALUES ($1,$2)`,
    [jti, expireAt],
  );
}

export async function deleteExpiredToken() {
  await pool.query(`DELETE FROM revoked_token WHERE expire_at < now()`);
}

