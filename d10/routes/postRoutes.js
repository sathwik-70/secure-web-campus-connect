import { Router } from "express";
import { createPostcontroller } from "../controllers/post.js";
import { verifyToken } from "../middleware/authmiddleware.js";
import upload from "../middleware/multer.js";


const router = Router();

router.post("/createpost", verifyToken, upload.single("image"), createPostcontroller);


export default router;
