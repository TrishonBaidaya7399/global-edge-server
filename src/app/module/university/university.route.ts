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
import { authenticate } from "../../middleware/authenticate";

const router = Router();

router.post("/create", authenticate, createUniversity);
router.patch("/:id", authenticate, updateUniversity);
router.delete("/:id", authenticate, deleteUniversity);
router.patch("/:delete", authenticate, deleteUniversity);
router.get("/", getUniversities);
router.get("/get-cities", getCities);
router.get("/:slug", getSingleUniversity);
router.get("/get-by-id/:id", getSingleUniversityById);

export const UniversityRoutes = router;
