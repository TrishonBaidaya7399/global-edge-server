import { Router } from "express";
import { UniversityRoutes } from "../module/university/university.route";
import { CountryRoutes } from "../module/Country/country.routes";
import CategoryRoutes from "../module/fieldCategory/fieldCategory.routes";
import programRoutes from "../module/program/program.routes";
import AuthRoutes from "../module/auth/auth.routes";
import applicationRoutes from "../module/application/application.routes";
import UserRoutes from "../module/user/user.routes";
import ScholarshipRoutes from "../module/scholership/scholarship.routes";
import { UploadRoutes } from "../module/upload/upload.routes";

const router = Router();

const moduleRoutes = [
  { path: "/university", route: UniversityRoutes },
  { path: "/country", route: CountryRoutes },
  { path: "/category", route: CategoryRoutes },
  { path: "/program", route: programRoutes },
  { path: "/application", route: applicationRoutes },
  { path: "/auth", route: AuthRoutes },
  { path: "/admin", route: UserRoutes },
  { path: "/scholarship", route: ScholarshipRoutes },
  { path: "/upload", route: UploadRoutes },
];
moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
