"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const fieldCategory_controller_1 = require("./fieldCategory.controller");
const router = (0, express_1.Router)();
// Create a new field category
router.post("/", fieldCategory_controller_1.createFieldCategory);
// Update a field category by ID
router.patch("/:id", fieldCategory_controller_1.updateFieldCategory);
// Get a single field category by ID
router.get("/:id", fieldCategory_controller_1.getFieldCategory);
// Get all field categories with optional filters
router.get("/", fieldCategory_controller_1.getAllFieldCategories);
router.delete("/:id", fieldCategory_controller_1.deleteFieldCategory);
const CategoryRoutes = router;
exports.default = CategoryRoutes;
