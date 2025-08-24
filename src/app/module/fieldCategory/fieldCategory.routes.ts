import { Router } from "express";
import {
  createFieldCategory,
  deleteFieldCategory,
  getAllFieldCategories,
  getFieldCategory,
  updateFieldCategory,
} from "./fieldCategory.controller";

const router = Router();

// Create a new field category
router.post("/", createFieldCategory);

// Update a field category by ID
router.patch("/:id", updateFieldCategory);

// Get a single field category by ID
router.get("/:id", getFieldCategory);

// Get all field categories with optional filters
router.get("/", getAllFieldCategories);

router.delete("/:id", deleteFieldCategory);

const CategoryRoutes = router;

export default CategoryRoutes;
