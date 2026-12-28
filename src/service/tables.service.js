import * as tableRepo from "../repo/tables.repo.js";
import {AppError} from "../util/AppError.js"

export async function addTables(number, capacity) {
  const table = await tableRepo.addTables(number, capacity);
  return table;
}

export async function listTables(){
  const tables = await tableRepo.listTables();
  if(tables.length === 0) throw new AppError("there is no table in the database", 200);
  return tables;
}