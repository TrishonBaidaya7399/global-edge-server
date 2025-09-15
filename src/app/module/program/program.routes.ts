// src/routes/program.ts

import express from "express";
import {
  createProgram,
  updateProgram,
  getProgramById,
  deleteProgram,
  getAllPrograms,
  getProgramBySlug,
  getSearchPrograms,
  getAllProgramSlugs,
} from "../program/program.controller"; // Adjust path as needed

const router = express.Router();

// Create a new program
router.post("/", createProgram);

// Update a program by ID
router.put("/:id", updateProgram);

// Get a single program by ID
router.get("/get-program-by-id/:id", getProgramById);

// Get a single program by slug
router.get("/get-program-by-slug/:slug", getProgramBySlug);

router.get("/all-slugs", getAllProgramSlugs);

router.get("/search", getSearchPrograms);

// Delete a program by ID
router.delete("/:id", deleteProgram);

// Get all programs with pagination and search
router.get("/", getAllPrograms);

const programRoutes = router;

export default programRoutes;
