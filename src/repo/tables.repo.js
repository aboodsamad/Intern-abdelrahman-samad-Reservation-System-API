import {pool} from "./pg.repo.js";

export async function addTables(number, capacity) {
  const { rows } = await pool.query(
    `INSERT INTO tables (number, capacity)  values ($1,$2) RETURNING *`, [number, capacity]
  );
  return rows[0];
}

export async function listTables(){
  const {rows} = await pool.query(`SELECT * FROM tables`);
  return rows;
}