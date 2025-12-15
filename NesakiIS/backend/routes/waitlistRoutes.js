import express from "express";
import {
  deleteWaitlistItem,
  getWaitlist,
  submitCommission,
  updateWaitlistStatus,
} from "../controllers/waitlistController.js";
import { admin, protect } from "../middleware/authMiddleware.js";
const router = express.Router();

router.route("/").get(getWaitlist).post(protect, submitCommission);

router
  .route("/:id")
  .put(protect, admin, updateWaitlistStatus)
  .delete(protect, admin, deleteWaitlistItem);

export default router;
