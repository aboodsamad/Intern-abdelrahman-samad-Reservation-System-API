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