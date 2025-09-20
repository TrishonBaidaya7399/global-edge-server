import express from "express";
import {
  deleteApplication,
  getAllApplications,
  submitApplication,
  updateApplication,
} from "./application.controller";
import { authenticate } from "../../middleware/authenticate";
const router = express.Router();

// User routes
router.post("/submit", submitApplication);

// Admin routes (protected by auth middleware)
router.get("/", authenticate, getAllApplications);
router.delete("/:id", authenticate, deleteApplication);
router.put("/:id", authenticate, updateApplication);

const applicationRoutes = router;

export default applicationRoutes;
