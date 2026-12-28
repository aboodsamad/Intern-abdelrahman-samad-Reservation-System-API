import express from "express";
import { authenticate, checkCapacity, checkNumber, requireRole } from "../middleware/res.middleware.js";
import * as controller from "../controller/user.controller.js";
import * as tableController from "../controller/tables.controller.js"
export const adminRouter = express.Router();

adminRouter.use(authenticate, requireRole("admin"));

adminRouter.get("/users", controller.listUsers);
adminRouter.post("/table/add",checkNumber, checkCapacity, tableController.addTable);
adminRouter.get("/table/list",tableController.listTables);