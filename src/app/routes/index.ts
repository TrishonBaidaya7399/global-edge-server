import { Router } from "express";
import { UniversityRoutes } from "../module/university/university.route";
import { CountryRoutes } from "../module/Country/country.routes";
import CategoryRoutes from "../module/fieldCategory/fieldCategory.routes";
import programRoutes from "../module/program/program.routes";

const router = Router();

const moduleRoutes = [
  { path: "/university", route: UniversityRoutes },
  { path: "/country", route: CountryRoutes },
  { path: "/category", route: CategoryRoutes },
  { path: "/program", route: programRoutes },
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
