import { Router } from "express";
import { countryController } from "./country.controller";

const router = Router();

router.get("/", countryController.getCountries);
router.post("/create", countryController.createCountry);
router.patch("/update/:id", countryController.updateCountry);
router.delete("/:id", countryController.updateCountry);

export const CountryRoutes = router;
