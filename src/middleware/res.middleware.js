import { AppError } from "../util/AppError.js";
import validator from "validator";
import jwt from "jsonwebtoken";
import { isRevoked } from "../repo/user.repo.js";

export function checkPasswordLogIn(req, res, next) {
  const password = req.body?.password ?? "";
  if (!password.trim()) throw new AppError("Invalid password or email", 403);

  next();
}

export async function checkId(req, res, next) {
  const id = req.body?.id ?? undefined;
  if (!id || typeof id !== "number" || id < 0)
    throw new AppError("Please Enter a Valid Id", 400);
  next();
}
export function checkEmail(req, res, next) {
  const email = req.body?.email ?? "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email))
    throw new AppError("Invalid email or passwors", 403);

  next();
}

export function checkUsername(req, res, next) {
  const username = req.body?.name ?? "";
  if (!username.trim() || typeof username !== "string")
    throw new AppError("please Enter valid username ", 404);
  next();
}

export async function checkPasswordsignUp(req, res, next) {
  const password = req.body?.password ?? "";
  if (!validator.isStrongPassword(password, { minLength: 8 }))
    throw new AppError("Password is too weak", 400);

  next();
}

export async function checkNumber(req, res, next) {
  const number = req.body.number ?? -1;
  if (number < 0) throw new AppError("Enter a valid table number", 400);
  next();
}

export async function checkCapacity(req, res, next) {
  const capacity = req.body.capacity ?? -1;
  if (capacity < 0) throw new AppError("ENter a valid capacity", 400);
  next();
}

export async function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer "))
    throw new AppError("No token provided", 401);

  const [, token] = header.split(" ");
  let playload;
  try {
    playload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError("Invalid or Expired Token", 401);
  }

  if (await isRevoked(playload.jti))
    throw new AppError("Invalid or Expired Token", 401);
  req.user = playload;
  next();
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) throw new AppError("Forbiden", 403);
    next();
  };
}
