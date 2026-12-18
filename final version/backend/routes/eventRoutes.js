import { Router } from "express";
import {
  createEventController,
  getAllEventsController,
  deleteEventController,
} from "../controllers/event.js";
import { verifyToken } from "../middleware/authmiddleware.js";

const router = Router();

router.get("/", getAllEventsController);
router.post("/create", verifyToken, createEventController);
router.delete("/:id", verifyToken, deleteEventController);

export default router;
