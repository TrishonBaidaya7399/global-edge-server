import { MulterError } from "multer";
import {
  TErrorSourse,
  TGenericErrorResponse,
} from "../app/interface/error.interface";

const handleMulterError = (err: MulterError): TGenericErrorResponse => {
  const errorSources: TErrorSourse = [
    {
      path: err?.field || "",
      message: `Failed to upload to multer, ${err.message}`,
    },
  ];

  return {
    success: false,
    statusCode: 400,
    message: "Failed to upload file",
    errorSources,
    stack: err?.stack,
  };
};

export default handleMulterError;
