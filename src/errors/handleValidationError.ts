import mongoose from "mongoose";
import {
  TErrorSourse,
  TGenericErrorResponse,
} from "../app/interface/error.interface";

export const handleValidationError = (
  err: mongoose.Error.ValidationError
): TGenericErrorResponse => {
  const errorSources: TErrorSourse = [];

  console.log(
    Array(err.errors).map((er) => {
      Object.keys(er).map((singleError) => {
        console.log(er[singleError]?.message);
        errorSources.push({
          path: singleError,
          message: er[singleError]?.message,
        });
      });
    })
  );

  return {
    success: false,
    statusCode: 400,
    message: "Data validation error",
    errorSources,
    stack: err?.stack,
  };
};
