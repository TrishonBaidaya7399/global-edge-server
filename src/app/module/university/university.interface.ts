import { Types } from "mongoose";

export type TUniversity = {
  name: string;
  short_name: string;
  country: Types.ObjectId;
  slug: string;
  city: string;
  state_province: string;
  logo_url: string;
  banner_image_url: string;
  website_url: string;
  established_year: string;
  university_type: "public" | "private" | "international";
  accreditation: string;
  ranking_national: number;
  ranking_international: number;
  total_students: number;
  international_students: number;
  description: string;
  facilities: string;
  is_featured: boolean;
  is_active: boolean;
};
