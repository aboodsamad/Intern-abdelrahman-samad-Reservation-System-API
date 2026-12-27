import express from "express";
import {
  authenticate,
  checkEmail,
  checkId,
  checkPasswordLogIn,
  checkPasswordsignUp,
  checkUsername,
} from "../middleware/res.middleware.js";
import * as controller from "../controller/user.controller.js";
export const router = express.Router();

router.post("/login", checkEmail, checkPasswordLogIn, controller.logIn);

router.post(
  "/register",
  checkEmail,
  checkUsername,
  checkPasswordsignUp,
  controller.register,
);
router.use(authenticate);
router.get("/me", checkId, controller.getMe);

router.post("/logout", controller.logOut);
