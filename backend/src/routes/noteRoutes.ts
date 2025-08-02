import { Router } from "express";
import {
  deleteNote,
  getNoteById,
  getNotes,
  patchNote,
  postNote,
  putNote,
} from "../controllers/noteController";

const router = Router();

router.get("/", getNotes);
router.get("/:id", getNoteById);
router.post("/", postNote);
router.put("/:id", putNote);
router.patch("/:id", patchNote);
router.delete("/:id", deleteNote);

export default router;
