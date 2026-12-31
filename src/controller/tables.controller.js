import * as  tableService from "../service/tables.service.js";

export async function addTable(req, res) {
  const { number, capacity } = req.body;
  const table = await tableService.addTables(number, capacity);
  return res.status(201).json(table);
}

export async function listTables(req,res){
  const tables = await tableService.listTables();
  return res.status(200).json(tables);
}
export async function reserveTable(req,res){
  const {table_id, customer_id, party_size, start_time, end_time} = req.body;
  const reservation = await tableService.reserveTable(customer_id,
  table_id,
  party_size,
  start_time,
  end_time,);
  return res.status(201).json(reservation);
}

export async function listReservations(req,res){
  const reservations = await tableService.listReservations();
  return res.status(200).json(reservations);
}

export async function listReservedTableForDay(req,res){
  const {id, start_time} = req.body;
  const tableTime = await tableService.listReservedTableForDay(id, start_time);
  return res.status(200).json(tableTime);
}

export async function listAvailableTablesTime(req,res){
  const day = req.body.start_time;
  const tablesTime = await tableService.listAvailableTablesTime(day);
  return res.status(200).json(tablesTime);
}

export async function cancelReservation(req,res){
  const {id} = req.user;
  const {reservation_id} = req.body;
  const reservation = await tableService.cancelResservation(reservation_id, id);
  return res.status(201).json(reservation);
}

export async function listUserReservations(req,res){
  const {customer_id} = req.body;
  const reservations = await tableService.listUserReservations(customer_id);
  return res.status(200).json(reservations);
}