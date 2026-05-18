import { Router } from "express";
import { getTasks, createTask, updateTask, deleteTask, getTaskStats } from "../controllers/task.controller.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.get("/stats", getTaskStats);

export default router;
