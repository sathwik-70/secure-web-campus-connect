import { Router } from "express";
import {
  createCommentController,
  getCommentsByPostController,
} from "../controllers/comment.js";
import { verifyToken } from "../middleware/authmiddleware.js";

const router = Router();

router.get("/:postId", getCommentsByPostController);
router.post("/:postId", verifyToken, createCommentController);

export default router;
