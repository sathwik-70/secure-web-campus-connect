import {Router} from "express";
import {registerusercontroller} from "../controllers/auth.js"

const router = Router();

router.post("/register",registerusercontroller)

export default router;

