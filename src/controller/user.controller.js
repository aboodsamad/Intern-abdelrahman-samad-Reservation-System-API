import * as service from "../service/user.service.js";

export async function logIn(req, res) {
  const { email, password } = req.body ?? "";
  const user = await service.logIn(email, password);
  return res.status(200).json(user);
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  const user = await service.register(name, email, password);
  return res.status(201).json(user);
}

export async function getMe(req, res) {
  const id = req.user?.id;
  const user = await service.getMe(id);
  return res.status(200).json(user);
}

export async function listUsers(req, res) {
  const users = await service.listUsers();
  return res.status(200).json(users);
}

export async function logOut(req, res) {
  const { jti, exp } = req.user;
  await service.logOut(jti, exp);
  return res
    .status(200)
    .json({ message: "you have been successfully loged out" });
}
