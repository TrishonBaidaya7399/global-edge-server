import { Schema, model, Document, Types } from "mongoose";

interface IScholarship extends Document {
  title: string;
  description: string;
  amount: string;
  deadline: Date;
  eligibility: string[];
  applicationLink?: string;
  type: "merit-based" | "need-based" | "athletic" | "academic" | "other";
  university: Types.ObjectId;
  program?: Types.ObjectId;
  country?: string;
  createdAt: Date;
  updatedAt: Date;
}

const scholarshipSchema = new Schema<IScholarship>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    amount: {
      type: String, // Can be a number or descriptive like "Full tuition"
      required: true,
    },
    deadline: {
      type: Date,
      required: true,
    },
    eligibility: {
      type: [String], // Array of eligibility criteria
      default: [],
    },
    applicationLink: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: ["merit-based", "need-based", "athletic", "academic", "other"],
      default: "other",
    },
    university: {
      type: Schema.Types.ObjectId,
      ref: "University", // Assuming you have a University model
      required: true,
    },
    program: {
      type: Schema.Types.ObjectId,
      ref: "Program", // Assuming you have a Program model; optional if scholarship is university-wide
      required: false,
    },
    country: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

export const Scholarship = model<IScholarship>(
  "Scholarship",
  scholarshipSchema
);
