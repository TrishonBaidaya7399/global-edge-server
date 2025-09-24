import { model, Schema } from "mongoose";
import { IApplication } from "./application.interface";

const applicationSchema = new Schema<IApplication>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    country: { type: Schema.Types.ObjectId, ref: "Country", required: true },
    program: { type: Schema.Types.ObjectId, ref: "Program", required: true },
    // university: {
    //   type: Schema.Types.ObjectId,
    //   ref: "University",
    //   required: true,
    // },
    message: { type: String },
    nid: { type: String },
    highestEducationalCertificate: { type: String },
    whiteBackgroundPhoto: { type: String },
    passportInfo: { type: String },
    additionalDocuments: [{ type: String }],
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Application = model<IApplication>("Application", applicationSchema);
export default Application;
