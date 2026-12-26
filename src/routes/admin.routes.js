import express from "express";
import { authenticate, requireRole } from "../middleware/res.middleware.js";
export const adminRouter = express.Router();

adminRouter.use(authenticate, requireRole("admin"));
