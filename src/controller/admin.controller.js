import * as adminService from "../service/admin.service.js";

export async function listUsers(req, res) {
  const users = await adminService.listUsers();
  return res.status(200).json(users);
}
