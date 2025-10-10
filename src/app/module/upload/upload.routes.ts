import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";
import { uploadController } from "./upload.controller";
import { uploadDocument, uploadImage } from "../../middleware/upload";

const router = Router();

router.post(
  "/upload-image",
  authenticate,
  uploadImage,
  uploadController.uploadImage
);
router.post("/upload-document", uploadDocument, uploadController.uploadImage);

export const UploadRoutes = router;
