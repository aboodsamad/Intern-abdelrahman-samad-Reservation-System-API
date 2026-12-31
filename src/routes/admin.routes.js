import express from "express";
import {
  authenticate,
  checkNumbers,
  requireRole,
} from "../middleware/res.middleware.js";
import * as controller from "../controller/user.controller.js";
import * as tableController from "../controller/tables.controller.js";
export const adminRouter = express.Router();

adminRouter.use(authenticate, requireRole("admin"));

adminRouter.get("/users", controller.listUsers);
adminRouter.post(
  "/table/add",
  checkNumbers("number"),
  checkNumbers("capacity"),
  tableController.addTable,
);
adminRouter.get("/table/list", tableController.listTables);

adminRouter.get("/reservation/list", tableController.listReservations);