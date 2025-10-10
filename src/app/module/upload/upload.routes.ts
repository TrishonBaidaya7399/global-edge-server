import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";
import { uploadController } from "./upload.controller";
import { uploadImage } from "../../middleware/upload";

const router = Router();

router.post(
  "/upload-image",
  authenticate,
  uploadImage,
  uploadController.uploadImage
);
// router.post("/upload-document", uploadController.uploadDocument);

export const UploadRoutes = router;
