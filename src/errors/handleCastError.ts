import mongoose from "mongoose";
import {
  TErrorSourse,
  TGenericErrorResponse,
} from "../app/interface/error.interface";

export const handleCastError = (
  err: mongoose.Error.CastError
): TGenericErrorResponse => {
  const errorSources: TErrorSourse = [
    {
      path: err.path,
      message: err.message,
    },
  ];

  return {
    success: false,
    statusCode: 400,
    message: "Invalid id",
    errorSources,
    stack: err?.stack,
  };
};
