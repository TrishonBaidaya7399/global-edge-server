import { Types } from "mongoose";

export interface IFieldCategory {
  parent?: Types.ObjectId | null;
  name: string;
  slug: string;
  description?: string;
  is_active: boolean;
  _id: string;
}
