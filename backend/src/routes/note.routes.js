import { Router } from "express";
import { getNotes, createNote, updateNote, deleteNote, togglePin } from "../controllers/note.controller.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.get("/", getNotes);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);
router.patch("/:id/pin", togglePin);

export default router;
