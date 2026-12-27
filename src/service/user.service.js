import * as repo from "../repo/user.repo.js";
import { AppError } from "../util/AppError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

export async function logIn(email, password) {
  const user = (await repo.findByEmail(email)) ?? "";
  if (!user) throw new AppError("email or password are invalid", 401);

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError("Invalid email or password", 401);

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN, jwtid: randomUUID() },
  );

  const { password: _removed, ...safeUser } = user;
  return { token, safeUser };
}

export async function register(name, email, password) {
  const exist = await repo.findByEmail(email);
  if (exist) throw new AppError("email already exist", 401);
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await repo.register(name, email, hashedPassword);
  return user;
}

export async function getMe(id) {
  const user = await repo.getMe(id);
  if (!user) throw new AppError("this user does not exist", 404);
  return user;
}

export async function listUsers() {
  const users = await repo.listUsers();
  if (users.length == 0) throw new AppError("there is no users", 200);
  return users;
}

export async function logOut(jti, expire_at) {
  await repo.revokeToken(jti, new Date(expire_at * 1000));
  await repo.deleteExpiredToken();
}
