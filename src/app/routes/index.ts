import { Router } from "express";
import { UniversityRoutes } from "../module/university/university.route";

const router = Router();

const moduleRoutes = [{ path: "/university", route: UniversityRoutes }];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
