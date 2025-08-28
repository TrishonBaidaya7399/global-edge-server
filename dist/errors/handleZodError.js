"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleZodError = void 0;
const handleZodError = (err) => {
    const errorSources = err.issues.map((issue) => ({
        path: issue.path[issue.path.length - 1],
        message: issue.message,
    }));
    return {
        success: false,
        statusCode: 400,
        message: "Data validation error",
        errorSources,
        stack: err === null || err === void 0 ? void 0 : err.stack,
    };
};
exports.handleZodError = handleZodError;
