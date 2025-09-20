import { Router } from "express";
import {
  addScholarship,
  deleteScholarship,
  updateScholarship,
  getScholarshipById,
  getAllScholarships,
} from "./scholarship.controller";

const router = Router();

// Route to add a new scholarship
router.post("/", addScholarship);

// Route to delete a scholarship by ID
router.delete("/:id", deleteScholarship);

// Route to update a scholarship by ID
router.put("/:id", updateScholarship);

// Route to get a scholarship by ID
router.get("/:id", getScholarshipById);

// Route to get all scholarships with optional filters
router.get("/", getAllScholarships);

const ScholarshipRoutes = router;

export default ScholarshipRoutes;
