import { Router } from "express";
import {
  createUniversity,
  getSingleUniversity,
  getUniversities,
  getCities,
} from "./university.controller";

const router = Router();

router.post("/create", createUniversity);
router.get("/", getUniversities);
router.get("/get-cities", getCities);
router.get("/:slug", getSingleUniversity);

export const UniversityRoutes = router;
