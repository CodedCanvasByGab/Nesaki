import express from "express";
import {
  getServicePrice,
  getServices,
  updateServicePrice,
  updateSlotsGroup,
} from "../controllers/serviceController.js";
import { admin, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getServices);

router.post("/price", getServicePrice);

router.put("/:serviceId", protect, admin, updateServicePrice);

router.put("/slots/:group", protect, admin, updateSlotsGroup);

export default router;
