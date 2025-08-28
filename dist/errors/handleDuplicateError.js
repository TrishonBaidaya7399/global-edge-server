"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const handleDuplicateError = (err) => {
    const errorSources = [
        {
            path: (err && (err === null || err === void 0 ? void 0 : err.keyPattern) && Object.keys(err === null || err === void 0 ? void 0 : err.keyPattern)[0]) || "",
            message: `${err && (err === null || err === void 0 ? void 0 : err.keyValue) && Object.values(err === null || err === void 0 ? void 0 : err.keyValue)[0]} already exists`,
        },
    ];
    return {
        success: false,
        statusCode: 400,
        message: "Duplicate id error",
        errorSources,
        stack: err === null || err === void 0 ? void 0 : err.stack,
    };
};
exports.default = handleDuplicateError;
