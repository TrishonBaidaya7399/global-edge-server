import { Router } from "express";
import {
  addScholarship,
  deleteScholarship,
  updateScholarship,
  getScholarshipById,
  getAllScholarships,
  getScholarshipBySlug,
} from "./scholarship.controller";
import { authenticate } from "../../middleware/authenticate";

const router = Router();

// Route to add a new scholarship
router.post("/", authenticate, addScholarship);

// Route to delete a scholarship by ID
router.delete("/:id", authenticate, deleteScholarship);

// Route to update a scholarship by ID
router.put("/:id", authenticate, updateScholarship);

// Route to get a scholarship by ID
router.get("/:id", getScholarshipById);
// Route to get a scholarship by ID
router.get("/by-slug/:slug", getScholarshipBySlug);

// Route to get all scholarships with optional filters
router.get("/", getAllScholarships);

const ScholarshipRoutes = router;

export default ScholarshipRoutes;
