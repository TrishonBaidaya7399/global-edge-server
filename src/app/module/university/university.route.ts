import { Router } from "express";
import {
  createUniversity,
  getSingleUniversity,
  getUniversities,
} from "./university.controller";

const router = Router();

router.post("/create", createUniversity);
router.get("/", getUniversities);
router.get("/:slug", getSingleUniversity);

export const UniversityRoutes = router;
