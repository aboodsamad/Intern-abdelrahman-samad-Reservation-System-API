import { AppError } from "../util/AppError.js";

export function checkPasswordLogIn(req, res, next) {
  console.log("pas");
  const password = res.body?.password ?? "";
  if (!password.trim() || typeof password !== "string")
    throw new AppError("Invalid password or email", 403);

  next();
}

export function checkEmail(req, res, next) {
  console.log("emial");
  const email = res.body?.email ?? "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email))
    throw new AppError("Invalid email or passwors", 403);

  next();
}

export function checkUsername(req, res, next) {
  console.log("username");
  const username = req.body?.username ?? "";
  if (!username.trim() || typeof username !== "string")
    throw new AppError("please Enter valid username ", 404);
  next();
}
