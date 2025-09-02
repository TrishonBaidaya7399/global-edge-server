import express from "express";
import {
  deleteApplication,
  getAllApplications,
  submitApplication,
  updateApplication,
} from "./application.controller";
const router = express.Router();

// User routes
router.post("/submit", submitApplication);

// Admin routes (protected by auth middleware)
router.get("/", getAllApplications);
router.delete("/:id", deleteApplication);
router.put("/:id", updateApplication);

const applicationRoutes = router;

export default applicationRoutes;
