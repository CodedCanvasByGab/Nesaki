import express from "express";
import {
  authAdmin,
  authUser,
  registerUser,
} from "../controllers/userController.js";
const router = express.Router();

router.post("/", registerUser);
router.post("/login", authUser);
router.post("/admin/login", authAdmin);

export default router;
