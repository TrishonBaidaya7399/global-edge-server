import { Router } from "express";
import {
  createFieldCategory,
  deleteFieldCategory,
  getAllFieldCategories,
  getFieldCategory,
  updateFieldCategory,
} from "./fieldCategory.controller";
import { authenticate } from "../../middleware/authenticate";

const router = Router();

// Create a new field category
router.post("/", authenticate, createFieldCategory);

// Update a field category by ID
router.patch("/:id", authenticate, updateFieldCategory);

// Get a single field category by ID
router.get("/:id", getFieldCategory);

// Get all field categories with optional filters
router.get("/", getAllFieldCategories);

router.delete("/:id", authenticate, deleteFieldCategory);

const CategoryRoutes = router;

export default CategoryRoutes;
