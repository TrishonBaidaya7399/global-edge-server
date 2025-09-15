import { Model, Types } from "mongoose";

// Interface for Admission Requirement subdocument
interface IAdmissionRequirement {
  type: string; // e.g., 'academic'
  name: string;
  description: string;
  mandatory: boolean;
}

interface IGPARequirment {
  type: "cgpa" | "gpa";
  score: number;
  minScore: number;
}

// Interface for Language Requirement subdocument
interface ILanguageRequirement {
  test_type: string; // e.g., 'IELTS', 'TOEFL'
  overall_score: string;
  reading: string;
  writing: string;
  listening: string;
  speaking: string;
}

// Interface for Program document
export interface IProgram {
  name: string;
  slug: string;
  concentration: string;
  tution_info: string;
  average_living_cost: number;
  university: Types.ObjectId; // Reference to University model
  degree_type: "phd" | "master" | "bachelor" | "diploma" | "certificate"; // Could be ObjectId if referencing a DegreeType model, but kept as string based on form
  category: Types.ObjectId; // Reference to FieldSubcategory model
  description: string; // Rich text/HTML
  overview: string; // Rich text/HTML
  duration_months: number;
  duration_display: string;
  study_mode: "full-time" | "part-time" | "online" | "hybrid"; // e.g., 'full-time', 'part-time'
  attendance_type: "on-campus" | "online" | "hybrid"; // e.g., 'on-campus', 'online'
  language_of_instruction: string;
  total_credits: number;
  application_fee: number;
  process_time: number;
  tuition_fee_local: number;
  tuition_fee_international: number;
  tuition_fee_currency: string; // e.g., 'USD'
  tuition_fee_period: "total" | "per_year" | "per_semester" | "per_month"; // e.g., 'per_year'
  intake_months: number[]; // Array of month numbers (1-12)
  is_featured: boolean;
  is_active: boolean;
  work_permit: string;
  admission_requirements: IAdmissionRequirement[]; // Array of subdocuments
  language_requirements: ILanguageRequirement[]; // Array of subdocuments
  gpa_requirement: IGPARequirment;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface ProgramModel extends Model<IProgram> {
  ensureAllLanguageRequirements: () => Promise<any>;
}
