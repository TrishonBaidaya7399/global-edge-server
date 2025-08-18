import { ZodError, ZodIssue } from "zod";
import {
  TErrorSourse,
  TGenericErrorResponse,
} from "../app/interface/error.interface";

export const handleZodError = (err: ZodError): TGenericErrorResponse => {
  const errorSources: TErrorSourse = err.issues.map((issue: ZodIssue) => ({
    path: issue.path[issue.path.length - 1],
    message: issue.message,
  }));

  return {
    success: false,
    statusCode: 400,
    message: "Data validation error",
    errorSources,
    stack: err?.stack,
  };
};
