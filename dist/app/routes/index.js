"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const university_route_1 = require("../module/university/university.route");
const country_routes_1 = require("../module/Country/country.routes");
const fieldCategory_routes_1 = __importDefault(require("../module/fieldCategory/fieldCategory.routes"));
const program_routes_1 = __importDefault(require("../module/program/program.routes"));
const router = (0, express_1.Router)();
const moduleRoutes = [
    { path: "/university", route: university_route_1.UniversityRoutes },
    { path: "/country", route: country_routes_1.CountryRoutes },
    { path: "/category", route: fieldCategory_routes_1.default },
    { path: "/program", route: program_routes_1.default },
];
moduleRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
