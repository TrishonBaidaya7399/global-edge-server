import { Router } from "express";
import { UniversityRoutes } from "../module/university/university.route";
import { CountryRoutes } from "../module/Country/country.routes";

const router = Router();

const moduleRoutes = [
  { path: "/university", route: UniversityRoutes },
  { path: "/country", route: CountryRoutes },
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
