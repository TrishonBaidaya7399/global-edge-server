"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleValidationError = void 0;
const handleValidationError = (err) => {
    const errorSources = [];
    console.log(Array(err.errors).map((er) => {
        Object.keys(er).map((singleError) => {
            var _a, _b;
            console.log((_a = er[singleError]) === null || _a === void 0 ? void 0 : _a.message);
            errorSources.push({
                path: singleError,
                message: (_b = er[singleError]) === null || _b === void 0 ? void 0 : _b.message,
            });
        });
    }));
    return {
        success: false,
        statusCode: 400,
        message: "Data validation error",
        errorSources,
        stack: err === null || err === void 0 ? void 0 : err.stack,
    };
};
exports.handleValidationError = handleValidationError;
