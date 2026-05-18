import { Router } from "express";
import { getDashboardStats } from "../controllers/analytics.controller.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/dashboard", getDashboardStats);

export default router;
