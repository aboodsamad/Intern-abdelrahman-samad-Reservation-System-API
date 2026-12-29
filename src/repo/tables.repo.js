import { pool } from "./pg.repo.js";

export async function addTables(number, capacity) {
  const { rows } = await pool.query(
    `INSERT INTO tables (number, capacity)  values ($1,$2) RETURNING *`,
    [number, capacity],
  );
  return rows[0];
}

export async function listTables() {
  const { rows } = await pool.query(`SELECT * FROM tables`);
  return rows;
}

export async function reserveTable(
  customer_id,
  table_id,
  party_size,
  start_time,
  end_time,
) {
  const { rows } = await pool.query(
    `INSERT INTO reservations
       (customer_id, table_id, party_size, start_time, end_time)
     SELECT $1, $2, $3, $4, $5
     FROM tables
     WHERE id = $2
       AND capacity >= $3
       AND NOT EXISTS (
         SELECT 1 FROM reservations
         WHERE table_id = $2
           AND status = 'confirmed'
           AND start_time < $5
           AND end_time > $4
       )
     RETURNING *`,
    [customer_id, table_id, party_size, start_time, end_time],
  );
  return rows[0];
}

export async function listReservations() {
  const { rows } = await pool.query(
    `SELECT c.name, t.number, r.party_size, r.start_time, r.end_time,r.status
    FROM reservations r
    JOIN customer c ON c.id = r.customer_id
    JOIN tables t ON t.id = r.table_id
    `,
  );
  return rows;
}

export async function listReservedTableForDay(table_id, day) {
  const { rows } = await pool.query(
    `
    select start_time, end_time
    FROM reservations 
    WHERE table_id = $1
      AND status = 'confirmed'
      AND start_time:: date = $2
    ORDER BY start_time
    `,
    [table_id, day],
  );
  return rows;
}

export async function listReservationsADay(day) {
  const { rows } = await pool.query(
    `SELECT r.start_time, r.end_time, t.number,t.id
    FROM reservations r
    JOIN customer c ON c.id = r.customer_id
    JOIN tables t ON t.id = r.table_id
    where r.start_time :: date = $1
    `,
    [day],
  );
  return rows;
}
