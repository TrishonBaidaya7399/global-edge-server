"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const universitySchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    slug: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    short_name: {
        type: String,
        required: true,
        trim: true,
    },
    country: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Country",
        required: true,
    },
    city: {
        type: String,
        required: true,
        trim: true,
    },
    state_province: {
        type: String,
        trim: true,
    },
    logo_url: {
        type: String,
        trim: true,
    },
    banner_image_url: {
        type: String,
        trim: true,
    },
    website_url: {
        type: String,
        trim: true,
    },
    established_year: {
        type: String,
        trim: true,
    },
    university_type: {
        type: String,
        enum: ["public", "private", "international"],
        required: true,
    },
    accreditation: {
        type: String,
        trim: true,
    },
    ranking_national: {
        type: Number,
        min: 0,
    },
    ranking_international: {
        type: Number,
        min: 0,
    },
    total_students: {
        type: Number,
        min: 0,
    },
    international_students: {
        type: Number,
        min: 0,
    },
    description: {
        type: String,
        trim: true,
    },
    facilities: {
        type: String,
        trim: true,
    },
    is_featured: {
        type: Boolean,
        default: false,
    },
    is_active: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});
const University = (0, mongoose_1.model)("University", universitySchema);
exports.default = University;
