import { Router } from "express";
import authRoutes from "./auth.routes.js";
import scheduleRoutes from "./schedule.routes.js";
import taskRoutes from "./task.routes.js";
import noteRoutes from "./note.routes.js";
import analyticsRoutes from "./analytics.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Study Planner API is running",
    version: "2.0.0",
    timestamp: new Date().toISOString(),
  });
});

router.use("/auth", authRoutes);
router.use("/schedules", scheduleRoutes);
router.use("/tasks", taskRoutes);
router.use("/notes", noteRoutes);
router.use("/analytics", analyticsRoutes);

export default router;
