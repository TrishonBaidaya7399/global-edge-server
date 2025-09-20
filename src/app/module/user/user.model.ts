import { Schema, model } from "mongoose";

interface IUser {
  email: string;
  password: string;
  name: string;
  isActive: boolean;
  role: "admin" | "user";
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    role: {
      type: String,
      enum: ["admin", "user"],
    },
  },
  { timestamps: true } // Adds createdAt and updatedAt
);

export const User = model<IUser>("User", UserSchema);
