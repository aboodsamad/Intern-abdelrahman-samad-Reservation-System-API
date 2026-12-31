import express from "express";
import {
  authenticate,
  checkDate,
  checkEmail,
  checkId,
  checkNumbers,
  checkPasswordLogIn,
  checkPasswordsignUp,
  checkREservationTime,
  checkUsername,
} from "../middleware/res.middleware.js";
import * as controller from "../controller/user.controller.js";
import * as tableController from "../controller/tables.controller.js";
export const router = express.Router();

router.post("/login", checkEmail, checkPasswordLogIn, controller.logIn);

router.post(
  "/register",
  checkEmail,
  checkUsername,
  checkPasswordsignUp,
  controller.register,
);
// router.use(authenticate);
router.get("/me", checkId("id"), controller.getMe);

router.post("/logout", controller.logOut);
router.post(
  "/reservation/add",
  checkId("customer_id"),
  checkId("table_id"),
  checkNumbers("party_size"),
  checkREservationTime,
  tableController.reserveTable,
);

router.get("/reservation/list", tableController.listReservations);
router.get(
  "/table/reservedtime",
  checkDate,
  tableController.listReservedTableForDay,
);
router.get(
  "/reservation/alltables",
  checkDate,
  tableController.listAvailableTablesTime,
);

router.use(authenticate);
router.delete(
  "/reservation/cancel",
  checkId("reservation_id"),
  tableController.cancelReservation,
);

router.get(
  "/reservation/user/reservation",
  checkId("customer_id"),
  tableController.listUserReservations,
);
