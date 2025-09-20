import { Schema, model, Document, Types } from "mongoose";

export interface IScholarship extends Document {
  title: string;
  description: string;
  slug: string;
  amount: string;
  deadline: Date;
  eligibility: string;
  applicationLink?: string;
  type: "merit-based" | "need-based" | "athletic" | "academic" | "other";
  university: Types.ObjectId;
  programs: Types.ObjectId[]; // Changed to array to support multiple programs
  createdAt?: Date;
  updatedAt?: Date;
}

const scholarshipSchema = new Schema<IScholarship>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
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
      type: String, // Array of eligibility criteria
      default: "",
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
      ref: "University", // Reference to University model
      required: true,
    },
    programs: {
      type: [Schema.Types.ObjectId], // Array of references to Program model
      ref: "Program", // Optional, as scholarship may apply to multiple or no specific programs
      default: [],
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
