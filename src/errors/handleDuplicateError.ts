import mongoose from "mongoose";
import {
  TErrorSourse,
  TGenericErrorResponse,
} from "../app/interface/error.interface";

const handleDuplicateError = (err: any): TGenericErrorResponse => {
  const errorSources: TErrorSourse = [
    {
      path: (err && err?.keyPattern && Object.keys(err?.keyPattern)[0]) || "",
      message: `${
        err && err?.keyValue && Object.values(err?.keyValue)[0]
      } already exists`,
    },
  ];

  return {
    success: false,
    statusCode: 400,
    message: "Duplicate id error",
    errorSources,
    stack: err?.stack,
  };
};

export default handleDuplicateError;
