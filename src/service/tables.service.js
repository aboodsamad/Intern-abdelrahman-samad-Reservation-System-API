
import * as tableRepo from "../repo/tables.repo.js";
import { AppError } from "../util/AppError.js";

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


export async function listReservations(){
  const reservations = await tableRepo.listReservations();
  if(reservations.length === 0) throw new AppError("there is no reservations", 200);
  return reservations;
}