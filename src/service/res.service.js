import * as repo from "../repo/user.repo.js";
import { AppError } from "../util/AppError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

export async function logIn(email, password) {
  console.log("heere")
  const user = await repo.findByEmail(email) ?? "";
  if (!user) throw new AppError("email or password are invalid", 401);
  console.log("there")
  if (!bcrypt.compare(password, user.password))
    throw new AppError("email or password are invalid", 401);

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.exp, jwtid: randomUUID() },
  );

  const {password: _removed, ...safeUser} = user;
  return {token , safeUser};
}
