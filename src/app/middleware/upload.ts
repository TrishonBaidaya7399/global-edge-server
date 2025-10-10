import { Request, Response, NextFunction } from "express";
import multer from "multer";
import { S3Client } from "@aws-sdk/client-s3";
import multerS3 from "multer-s3";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import config from "../config";

// Configure AWS S3 Client
const s3Client = new S3Client({
  region: config.aws_region,
  credentials: {
    accessKeyId: config.aws_accesskey || "",
    secretAccessKey: config.aws_secret_accesskey || "",
  },
});

const upload = multer({
  storage: multerS3({
    s3: s3Client,
    bucket: config.aws_bucket_name || "your-bucket-name",
    acl: "public-read", // Adjust based on your needs
    contentType: multerS3.AUTO_CONTENT_TYPE,
    serverSideEncryption: "AES256",
    metadata: function (
      req: Request,
      file: Express.Multer.File,
      cb: (error: any, metadata?: any) => void
    ) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (
      req: Request,
      file: Express.Multer.File,
      cb: (error: any, key?: string) => void
    ) {
      const fileExtension = path.extname(file.originalname);
      const fileName = `${uuidv4()}${fileExtension}`;
      cb(null, `uploads/${fileName}`);
    },
  }),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (
    req: Request,
    file: Express.Multer.File,
    cb: (error: any, acceptFile: boolean) => void
  ) => {
    console.log({ file });
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/svg+xml",
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, PNG, and GIF files are allowed"), false);
    }
  },
});

export const uploadDoc = multer({
  storage: multerS3({
    s3: s3Client,
    bucket: config.aws_bucket_name || "your-bucket-name",
    acl: "public-read", // Adjust based on your needs
    contentType: multerS3.AUTO_CONTENT_TYPE,
    serverSideEncryption: "AES256",
    metadata: function (
      req: Request,
      file: Express.Multer.File,
      cb: (error: any, metadata?: any) => void
    ) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (
      req: Request,
      file: Express.Multer.File,
      cb: (error: any, key?: string) => void
    ) {
      const fileExtension = path.extname(file.originalname);
      const fileName = `${uuidv4()}${fileExtension}`;
      cb(null, `uploads/${fileName}`);
    },
  }),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (
    req: Request,
    file: Express.Multer.File,
    cb: (error: any, acceptFile: boolean) => void
  ) => {
    console.log({ file });
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, DOC, DOCX, and TXT files are allowed"), false);
    }
  },
});

// Middleware to handle single image upload
export const uploadImage = upload.single("file");

export const uploadDocument = uploadDoc.single("file");

// Error handling middleware for Multer errors
export const handleMulterError = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: `Multer error: ${err.message}` });
  } else if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
};
