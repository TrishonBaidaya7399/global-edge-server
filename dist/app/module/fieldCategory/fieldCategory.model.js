"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FieldCategory = void 0;
const mongoose_1 = require("mongoose");
const fieldCategorySchema = new mongoose_1.Schema({
    parent: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "FieldCategory",
        default: null,
        required: false,
    },
    name: {
        type: String,
        required: true,
        maxlength: 100,
        trim: true,
    },
    slug: {
        type: String,
        required: true,
        maxlength: 100,
        trim: true,
        lowercase: true,
        unique: true,
    },
    description: {
        type: String,
        required: false,
    },
    is_active: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});
exports.FieldCategory = (0, mongoose_1.model)("FieldCategory", fieldCategorySchema);
