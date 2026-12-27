import * as tableRepo from "../repo/tables.repo.js";

export async function addTables(number, capacity) {
  const table = await tableRepo.addTables(number, capacity);
  return table;
}
