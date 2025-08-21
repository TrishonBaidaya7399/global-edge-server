import { Types } from "mongoose";

export interface IFieldCategory extends Document {
  parent_id?: Types.ObjectId | null;
  name: string;
  slug: string;
  description?: string;
  sort_order?: number;
  is_active: boolean;
}
