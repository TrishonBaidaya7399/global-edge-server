import { model, Schema } from "mongoose";
import { IFieldCategory } from "./fieldCategory.interface";

const fieldCategorySchema = new Schema<IFieldCategory>(
  {
    parent_id: {
      type: Schema.Types.ObjectId,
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
    sort_order: {
      type: Number,
      required: false,
      default: 0,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const FieldCategory = model<IFieldCategory>(
  "FieldCategory",
  fieldCategorySchema
);
