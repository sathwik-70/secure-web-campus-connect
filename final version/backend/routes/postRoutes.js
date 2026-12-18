import { Router } from "express";
import {
  createPostcontroller,
  getAllPostsController,
  deletePostController,
} from "../controllers/post.js";
import { verifyToken } from "../middleware/authmiddleware.js";
import upload from "../middleware/multer.js";

const router = Router();

router.get("/", getAllPostsController);
router.post("/createpost", verifyToken, upload.single("image"), createPostcontroller);
router.delete("/:id", verifyToken, deletePostController);

export default router;
