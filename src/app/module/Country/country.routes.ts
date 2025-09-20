import { Router } from "express";
import { countryController } from "./country.controller";
import { authenticate } from "../../middleware/authenticate";

const router = Router();

router.get("/", countryController.getCountries);
router.post("/create", authenticate, countryController.createCountry);
router.patch("/update/:id", authenticate, countryController.updateCountry);
router.delete("/:id", authenticate, countryController.deleteCountry);

export const CountryRoutes = router;
