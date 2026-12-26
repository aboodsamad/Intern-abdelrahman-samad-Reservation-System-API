import express from "express";
import { authenticate, requireRole } from "../middleware/res.middleware.js";
import * as adminController from "../controller/admin.controller.js";
export const adminRouter = express.Router();

adminRouter.use(authenticate, requireRole("admin"));

adminRouter.get("/users", adminController.listUsers);
