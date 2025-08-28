"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleCastError = void 0;
const handleCastError = (err) => {
    const errorSources = [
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
        stack: err === null || err === void 0 ? void 0 : err.stack,
    };
};
exports.handleCastError = handleCastError;
