import { Router } from "express";
import { createUniversity, getUniversities } from "./university.controller";

const router = Router();

router.post("/create", createUniversity);
router.get("/", getUniversities);

export const UniversityRoutes = router;
