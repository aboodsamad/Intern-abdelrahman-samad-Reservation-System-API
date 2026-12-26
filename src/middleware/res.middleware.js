import { AppError } from "../util/AppError.js";
import validator from "validator";

export function checkPasswordLogIn(req, res, next) {
  console.log("pas");
  const password = res.body?.password ?? "";
  if (!password.trim() || typeof password !== "string")
    throw new AppError("Invalid password or email", 403);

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
  console.log("username");
  const username = req.body?.name ?? "";
  if (!username.trim() || typeof username !== "string")
    throw new AppError("please Enter valid username ", 404);
  next();
}

export async function checkPasswordsignUp(req, res, next) {
  const password = req.body?.password ?? "";
  console.log(password, " fdjkahg");
  if (!validator.isStrongPassword(password, { minLength: 8 }))
    throw new AppError("Password is too weak", 400);

  next();
}

export function authenticate(req, res, next) {}
