import { Schema, Document } from "mongoose";

export interface IApplication extends Document {
  name: string;
  email: string;
  phoneNumber: string;
  country: Schema.Types.ObjectId;
  program: Schema.Types.ObjectId;
  university: Schema.Types.ObjectId;
  message: string;
  nid?: string;
  highestEducationalCertificate?: string;
  passportInfo?: string;
  whiteBackgroundPhoto?: string;
  additionalDocuments?: string[];
  status: "pending" | "approved" | "rejected";
  is_active?: boolean;
}
