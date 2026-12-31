import { AppError } from "../util/AppError.js";
import validator from "validator";
import jwt from "jsonwebtoken";
import { isRevoked } from "../repo/user.repo.js";

export function checkPasswordLogIn(req, res, next) {
  const password = req.body?.password ?? "";
  if (!password.trim()) throw new AppError("Invalid password or email", 403);

  next();
}

export function checkId(id_name) {
  return (req, res, next) => {
    const id = req.body[id_name] ?? undefined;
    if (!id || typeof id !== "number" || id < 0)
      throw new AppError("Please Enter a Valid Id", 400);
    next();
  };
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

export function checkPasswordsignUp(req, res, next) {
  const password = req.body?.password ?? "";
  if (!validator.isStrongPassword(password, { minLength: 8 }))
    throw new AppError("Password is too weak", 400);

  next();
}

export function checkNumbers(number_name) {
  return (req, res, next) => {
    const number = req.body[number_name] ?? -1;
    if (number < 0)
      throw new AppError(
        "Enter a valid number {table_number or party_size}",
        400,
      );
    next();
  };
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

export function checkREservationTime(req, res, next) {
  const { start_time, end_time } = req.body ?? "";
  const day = new Date(start_time).toLocaleDateString("en-CA", {
    timeZone: "Asia/Beirut",
  });
  const opening = new Date(`${day}T10:00:00+02:00`).getTime();
  const closing = new Date(`${day}T23:00:00+02:00`).getTime();

  const start = new Date(start_time).getTime();
  const end = new Date(end_time).getTime();
  if (
    !start ||
    !end ||
    start < Date.now() ||
    start >= end ||
    start >= end ||
    start < opening ||
    end > closing
  )
    throw new AppError("Please enter a valid reservation time ", 400);
  next();
}

export function checkDate(req, res, next) {
  const { start_time } = req.body;

  const isFormat = /^\d{4}-\d{2}-\d{2}$/.test(start_time);
  const parsed = new Date(start_time);

  if (
    !isFormat ||
    Number.isNaN(parsed.getTime()) ||
    !parsed.toISOString().startsWith(start_time)
  )
    throw new AppError("Date must be a valid YYYY-MM-DD", 400);

  next();
}
