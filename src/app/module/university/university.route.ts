import { Router } from "express";
import {
  createUniversity,
  getSingleUniversity,
  getUniversities,
  getCities,
  getSingleUniversityById,
  updateUniversity,
  deleteUniversity,
} from "./university.controller";

const router = Router();

router.post("/create", createUniversity);
router.patch("/:id", updateUniversity);
router.delete("/:id", deleteUniversity);
router.patch("/:delete", deleteUniversity);
router.get("/", getUniversities);
router.get("/get-cities", getCities);
router.get("/:slug", getSingleUniversity);
router.get("/get-by-id/:id", getSingleUniversityById);

export const UniversityRoutes = router;
