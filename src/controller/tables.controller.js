import * as tableService from "../service/tables.service.js";

export async function addTable(req, res) {
  const { number, capacity } = req.body;
  const table = await tableService.addTables(number, capacity);
  return res.status(201).json(table);
}

export async function listTables(req, res) {
  const tables = await tableService.listTables();
  return res.status(200).json(tables);
}
export async function reserveTable(req, res) {
  const customer_id = req.user.id;
  const { table_id, party_size, start_time, end_time } = req.body;
  const reservation = await tableService.reserveTable(
    customer_id,
    table_id,
    party_size,
    start_time,
    end_time,
  );
  return res.status(201).json(reservation);
}

export async function listReservations(req, res) {
  const reservations = await tableService.listReservations();
  return res.status(200).json(reservations);
}

export async function listReservedTableForDay(req, res) {
  const { table_id, date } = req.body;
  const tableTime = await tableService.listReservedTableForDay(table_id, date);
  return res.status(200).json(tableTime);
}

export async function listAvailableTablesTime(req, res) {
  const day = req.body.date;
  const tablesTime = await tableService.listAvailableTablesTime(day);
  return res.status(200).json(tablesTime);
}

export async function cancelReservation(req, res) {
  const { id } = req.user;
  const { reservation_id } = req.body;
  const reservation = await tableService.cancelResservation(reservation_id, id);
  return res.status(200).json(reservation);
}

export async function listUserReservations(req, res) {
  const id = req.user.id;
  const reservations = await tableService.listUserReservations(id);
  return res.status(200).json(reservations);
}
