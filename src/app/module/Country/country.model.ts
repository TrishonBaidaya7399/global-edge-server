// models/Country.ts
import mongoose, { Schema, Document, Model } from "mongoose";
import { TCountry } from "./country.interface";

const countrySchema: Schema<TCountry> = new Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    slug: { type: String, required: true, trim: true, unique: true },
    code: { type: String, required: true, uppercase: true, unique: true },
    phone_code: { type: String, required: true },
    flag_url: { type: String, required: true },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Prevent model overwrite in watch mode / hot reload
export const Country: Model<TCountry> =
  mongoose.models.Country || mongoose.model<TCountry>("Country", countrySchema);
