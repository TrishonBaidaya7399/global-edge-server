import { Router } from "express";
import { validateRecaptcha } from "./auth.controller";

const router = Router();

router.post("/validate-recaptcha", validateRecaptcha);

const AuthRoutes = router;

export default AuthRoutes;
