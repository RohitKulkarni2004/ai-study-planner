import { Router } from "express";
import { getSchedules, createSchedule, updateSchedule, deleteSchedule, getWeeklyStats } from "../controllers/schedule.controller.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.get("/", getSchedules);
router.post("/", createSchedule);
router.put("/:id", updateSchedule);
router.delete("/:id", deleteSchedule);
router.get("/stats/weekly", getWeeklyStats);

export default router;
