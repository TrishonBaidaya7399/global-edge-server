import { Router } from "express";
import { login, register, verifyAdmin } from "./user.controller";

const router = Router();

router.post("/verify-admin", verifyAdmin);
router.post("/admin-login", login);
router.post("/admin-register", register);

const UserRoutes = router;

export default UserRoutes;
