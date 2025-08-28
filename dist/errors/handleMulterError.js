"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const handleMulterError = (err) => {
    const errorSources = [
        {
            path: (err === null || err === void 0 ? void 0 : err.field) || "",
            message: `Failed to upload to multer, ${err.message}`,
        },
    ];
    return {
        success: false,
        statusCode: 400,
        message: "Failed to upload file",
        errorSources,
        stack: err === null || err === void 0 ? void 0 : err.stack,
    };
};
exports.default = handleMulterError;
