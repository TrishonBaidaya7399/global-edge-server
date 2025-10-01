"use strict";
// src/routes/program.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const program_controller_1 = require("../program/program.controller"); // Adjust path as needed
const router = express_1.default.Router();
// Create a new program
router.post("/", program_controller_1.createProgram);
// Update a program by ID
router.put("/:id", program_controller_1.updateProgram);
// Get a single program by ID
router.get("/get-program-by-id/:id", program_controller_1.getProgramById);
// Get a single program by slug
router.get("/get-program-by-slug/:slug", program_controller_1.getProgramBySlug);
router.get("/all-slugs", program_controller_1.getAllProgramSlugs);
router.get("/search", program_controller_1.getSearchPrograms);
// Delete a program by ID
router.delete("/:id", program_controller_1.deleteProgram);
// Get all programs with pagination and search
router.get("/", program_controller_1.getAllPrograms);
const programRoutes = router;
exports.default = programRoutes;
