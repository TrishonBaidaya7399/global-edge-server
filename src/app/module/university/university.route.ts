import { Router } from "express";
import { createUniversity } from "./university.controller";

const router = Router();

router.post("/create", createUniversity);

export const UniversityRoutes = router;
