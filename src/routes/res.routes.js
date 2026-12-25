import express from "express";
import {
  checkEmail,
  checkPasswordLogIn,
  checkUsername,
} from "../middleware/res.middleware.js";
import * as controller from "../controller/res.controller.js";
export const router = express.Router();

router.post(
  "/login",
  checkUsername,

  controller.logIn,
);
