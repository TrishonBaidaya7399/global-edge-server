"use strict";
// src/models/Program.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.Program = void 0;
const mongoose_1 = require("mongoose");
const DEFAULT_REQUIREMENTS = {
    IELTS: {
        test_type: "IELTS",
        overall_score: "",
        reading: "",
        writing: "",
        listening: "",
        speaking: "",
    },
    TOEFL: {
        test_type: "TOEFL",
        overall_score: "",
        reading: "",
        writing: "",
        listening: "",
        speaking: "",
    },
    PTE: {
        test_type: "PTE",
        overall_score: "",
        reading: "",
        writing: "",
        listening: "",
        speaking: "",
    },
    DUOLINGO: {
        test_type: "DUOLINGO",
        overall_score: "",
        reading: "",
        writing: "",
        listening: "",
        speaking: "",
    },
};
// Mongoose Schema for Program
const ProgramSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    concentration: { type: String, default: "" },
    university: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "University",
        required: true,
    },
    tution_info: { type: String, default: "" },
    degree_type: {
        type: String,
        required: true,
        enum: ["phd", "master", "bachelor", "diploma", "certificate"],
    }, // Assuming string ID for degree type
    category: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "FieldCategory",
        required: true,
    },
    description: { type: String, default: "" },
    overview: { type: String, default: "" },
    duration_months: { type: Number, required: true, min: 1 },
    duration_display: { type: String, default: "" },
    study_mode: {
        type: String,
        default: "full-time",
        enum: ["full-time", "part-time", "online", "hybrid"],
    },
    attendance_type: {
        type: String,
        default: "on-campus",
        enum: ["on-campus", "online", "hybrid"],
    },
    language_of_instruction: { type: String, default: "English" },
    total_credits: { type: Number, default: 0, min: 0 },
    application_fee: { type: Number, default: 0, min: 0 },
    average_living_cost: { type: Number, default: 0, min: 0 },
    tuition_fee_local: { type: Number, default: 0, min: 0 },
    tuition_fee_international: { type: Number, default: 0, min: 0 },
    tuition_fee_currency: {
        type: String,
        default: "USD",
    },
    tuition_fee_period: {
        type: String,
        default: "per_year",
        enum: ["total", "per_year", "per_semester", "per_month"],
    },
    intake_months: [{ type: Number, min: 1, max: 12 }],
    is_featured: { type: Boolean, default: false },
    is_active: { type: Boolean, default: true },
    slug: {
        type: String,
        required: true,
        unique: true,
    },
    admission_requirements: [
        {
            type: { type: String, default: "academic" },
            name: { type: String, required: true },
            description: { type: String, default: "" },
            mandatory: { type: Boolean, default: true },
        },
    ],
    language_requirements: [
        {
            test_type: {
                type: String,
                required: true,
                enum: ["IELTS", "TOEFL", "PTE", "DUOLINGO"],
            },
            overall_score: { type: String, default: "" },
            reading: { type: String, default: "" },
            writing: { type: String, default: "" },
            listening: { type: String, default: "" },
            speaking: { type: String, default: "" },
        },
    ],
    process_time: {
        type: Number,
    },
    work_permit: {
        type: String,
        default: "",
    },
    gpa_requirement: {
        type: {
            type: String,
            enum: ["cgpa", "gpa"],
            required: true,
        },
        score: {
            type: Number,
            required: true,
        },
        minScore: {
            type: Number,
            required: true,
        },
    },
    faqs: [
        {
            question: { type: String, required: true },
            answer: { type: String, required: true },
        },
    ],
}, { timestamps: true } // Automatically add createdAt and updatedAt
);
ProgramSchema.pre("validate", function (next) {
    // Ensure language_requirements array exists
    if (!this.language_requirements) {
        this.language_requirements = [];
    }
    const existingTestTypes = this.language_requirements.map((req) => req.test_type);
    const allTestTypes = ["IELTS", "TOEFL", "PTE", "DUOLINGO"];
    allTestTypes.forEach((testType) => {
        if (!existingTestTypes.includes(testType)) {
            this.language_requirements.push(DEFAULT_REQUIREMENTS[testType]);
        }
    });
    next();
});
// Export the Mongoose model
exports.Program = (0, mongoose_1.model)("Program", ProgramSchema);
