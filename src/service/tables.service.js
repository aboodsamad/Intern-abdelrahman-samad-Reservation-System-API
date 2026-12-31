import * as tableRepo from "../repo/tables.repo.js";
import { AppError } from "../util/AppError.js";
import { atBeirut, toTime, toDay } from "../util/time.helper.js";

export async function addTables(number, capacity) {
  const table = await tableRepo.addTables(number, capacity);
  return table;
}

export async function listTables() {
  const tables = await tableRepo.listTables();
  if (tables.length === 0)
    throw new AppError("there is no table in the database", 200);
  return tables;
}

export async function reserveTable(
  customer_id,
  table_id,
  party_size,
  start_time,
  end_time,
) {
  const reservation = await tableRepo.reserveTable(
    customer_id,
    table_id,
    party_size,
    start_time,
    end_time,
  );
  if (!reservation)
    throw new AppError(
      `reservation can not be done either there is conflict or you party size higher than the table capacity`,
      400,
    );
  return reservation;
}

export async function listReservations() {
  const reservations = await tableRepo.listReservations();
  if (reservations.length === 0)
    throw new AppError("there is no reservations", 200);
  return reservations;
}
export async function listReservedTableForDay(id, day) {
  const tableTime = await tableRepo.listReservedTableForDay(id, day);

  return findGaps(tableTime, day);
}

export async function listAvailableTablesTime(day) {
  const tables = await tableRepo.listTables();
  const reservations = await tableRepo.listReservationsADay(day);
  let gaps = tables.map((table) => ({
    table_number: table.number,
    free: findGaps(
      reservations.filter((t) => t.id === table.id),
      day,
    ),
  }));

  console.log(JSON.stringify({ date: day, gaps }, null, 2));
  return { date: day, gaps };
}

function findGaps(reservations, day) {
  let gaps = [];
  let freeFrom = atBeirut(day, `10:00:00`);
  const close = atBeirut(day, `23:00:00`);
  for (const reservation of reservations) {
    if (freeFrom < reservation.start_time) {
      gaps.push({ from: freeFrom, to: reservation.start_time });
    }
    freeFrom = reservation.end_time;
  }
  if (freeFrom < close) {
    gaps.push({ from: freeFrom, to: close });
  }
  return gaps.map((g) => ({ from: toTime(g.from), to: toTime(g.to) }));
}

export async function cancelResservation(reservation_id, customer_id) {
  const reservation = await tableRepo.cancelReservation(
    reservation_id,
    customer_id,
  );
  if (!reservation)
    throw new AppError(
      "this reservation does not exist or it is already canceled",
      404,
    );
  const day = toDay(reservation.start_time);
  reservation.start_time = toTime(reservation.start_time);
  reservation.end_time = toTime(reservation.end_time);
  return { day, ...reservation };
}

export async function listUserReservations(costumer_id) {
  const reservations = await tableRepo.listUserReservations(costumer_id);
  if (reservations.length === 0)
    throw new AppError("there is no reservation yet", 200);
  return reservations.map((r) => ({
    name: r.name,
    number: r.number,
    party_size: r.party_size,
    day: toDay(r.start_time),
    start_time: toTime(r.start_time),
    end_time: toTime(r.end_time),
    status: r.status,
  }));
}
