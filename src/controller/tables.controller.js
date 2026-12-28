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