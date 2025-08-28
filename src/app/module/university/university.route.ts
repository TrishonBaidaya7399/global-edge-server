import { Router } from "express";
import {
  createUniversity,
  getSingleUniversity,
  getUniversities,
  getCities,
  getSingleUniversityById,
} from "./university.controller";

const router = Router();

router.post("/create", createUniversity);
router.get("/", getUniversities);
router.get("/get-cities", getCities);
router.get("/:slug", getSingleUniversity);
router.get("/get-by-id/:id", getSingleUniversityById);

export const UniversityRoutes = router;
