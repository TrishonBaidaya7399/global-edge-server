import { Request, Response } from "express";
import httpStatus from "http-status";
import { Types } from "mongoose";
import catchAsync from "../../utils/catchAsync";
import AppError from "../../../errors/AppError";
import { Program } from "./program.mode";

export const createProgram = catchAsync(async (req: Request, res: Response) => {
  const {
    name,
    concentration,
    university,
    degree_type,
    category,
    description,
    overview,
    duration_months,
    duration_display,
    study_mode,
    attendance_type,
    language_of_instruction,
    total_credits,
    application_fee,
    tuition_fee_local,
    tuition_fee_international,
    tuition_fee_currency,
    tuition_fee_period,
    intake_months,
    is_featured,
    is_active,
    admission_requirements,
    language_requirements,
  } = req.body;

  // Validate required fields
  if (!name) {
    throw new AppError(httpStatus.BAD_REQUEST, "Name is required");
  }
  if (!university) {
    throw new AppError(httpStatus.BAD_REQUEST, "University is required");
  }
  if (!degree_type) {
    throw new AppError(httpStatus.BAD_REQUEST, "Degree type is required");
  }
  if (!category) {
    throw new AppError(httpStatus.BAD_REQUEST, "Field subcategory is required");
  }
  if (!duration_months) {
    throw new AppError(httpStatus.BAD_REQUEST, "Duration months is required");
  }

  // Validate ObjectIds
  if (!Types.ObjectId.isValid(university)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid university format");
  }
  if (!Types.ObjectId.isValid(category)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Invalid field subcategory format"
    );
  }

  // Check if program already exists (e.g., same name and university)
  const exists = await Program.findOne({ name, university });
  if (exists) {
    throw new AppError(httpStatus.CONFLICT, "Program already exists");
  }

  // Create new program
  const program = new Program({
    name,
    concentration: concentration || "",
    university,
    degree_type,
    category,
    description: description || "",
    overview: overview || "",
    duration_months: Number(duration_months),
    duration_display: duration_display || "",
    study_mode: study_mode || "full-time",
    attendance_type: attendance_type || "on-campus",
    language_of_instruction: language_of_instruction || "English",
    total_credits: Number(total_credits) || 0,
    application_fee: Number(application_fee) || 0,
    tuition_fee_local: Number(tuition_fee_local) || 0,
    tuition_fee_international: Number(tuition_fee_international) || 0,
    tuition_fee_currency: tuition_fee_currency || "USD",
    tuition_fee_period: tuition_fee_period || "per_year",
    intake_months: intake_months || [],
    is_featured: is_featured ?? false,
    is_active: is_active ?? true,
    admission_requirements: admission_requirements || [],
    language_requirements: language_requirements || [],
  });

  // Save to database
  const savedProgram = await program.save();

  // Send response
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Program created successfully",
    data: savedProgram,
  });
});

export const updateProgram = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!Types.ObjectId.isValid(id)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid program ID");
  }

  const program = await Program.findById(id);
  if (!program) {
    throw new AppError(httpStatus.NOT_FOUND, "Program not found");
  }

  const {
    name,
    concentration,
    university,
    degree_type,
    category,
    description,
    overview,
    duration_months,
    duration_display,
    study_mode,
    attendance_type,
    language_of_instruction,
    total_credits,
    application_fee,
    tuition_fee_local,
    tuition_fee_international,
    tuition_fee_currency,
    tuition_fee_period,
    intake_months,
    is_featured,
    is_active,
    admission_requirements,
    language_requirements,
  } = req.body;

  // Update fields if provided
  if (name) program.name = name;
  if (concentration !== undefined) program.concentration = concentration;
  if (university) {
    if (!Types.ObjectId.isValid(university)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid university format");
    }
    program.university = university;
  }
  if (degree_type) program.degree_type = degree_type;
  if (category) {
    if (!Types.ObjectId.isValid(category)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Invalid field subcategory format"
      );
    }
    program.category = category;
  }
  if (description !== undefined) program.description = description;
  if (overview !== undefined) program.overview = overview;
  if (duration_months) program.duration_months = Number(duration_months);
  if (duration_display !== undefined)
    program.duration_display = duration_display;
  if (study_mode) program.study_mode = study_mode;
  if (attendance_type) program.attendance_type = attendance_type;
  if (language_of_instruction)
    program.language_of_instruction = language_of_instruction;
  if (total_credits !== undefined)
    program.total_credits = Number(total_credits);
  if (application_fee !== undefined)
    program.application_fee = Number(application_fee);
  if (tuition_fee_local !== undefined)
    program.tuition_fee_local = Number(tuition_fee_local);
  if (tuition_fee_international !== undefined)
    program.tuition_fee_international = Number(tuition_fee_international);
  if (tuition_fee_currency) program.tuition_fee_currency = tuition_fee_currency;
  if (tuition_fee_period) program.tuition_fee_period = tuition_fee_period;
  if (intake_months) program.intake_months = intake_months;
  if (is_featured !== undefined) program.is_featured = is_featured;
  if (is_active !== undefined) program.is_active = is_active;
  if (admission_requirements)
    program.admission_requirements = admission_requirements;
  if (language_requirements)
    program.language_requirements = language_requirements;

  // Save updated program
  const updatedProgram = await program.save();

  // Send response
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Program updated successfully",
    data: updatedProgram,
  });
});

export const getProgramById = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid program ID");
    }

    const program = await Program.findById(id)
      .populate("university", "name") // Assuming University model has 'name'
      .populate("category", "name"); // Assuming FieldCategory model has 'name'

    if (!program) {
      throw new AppError(httpStatus.NOT_FOUND, "Program not found");
    }

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Program fetched successfully",
      data: program,
    });
  }
);

export const getProgramBySlug = catchAsync(async (req, res) => {
  const { slug } = req.params;

  const program = await Program.findOne({ slug })
    .populate("university") // Assuming University model has 'name'
    .populate("category"); // Assuming FieldCategory model has 'name'

  if (!program) {
    throw new AppError(httpStatus.NOT_FOUND, "Program not found");
  }

  // Send response
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Program fetched successfully",
    data: program,
  });
});

export const deleteProgram = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!Types.ObjectId.isValid(id)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid program ID");
  }

  const program = await Program.findByIdAndDelete(id);

  if (!program) {
    throw new AppError(httpStatus.NOT_FOUND, "Program not found");
  }

  // Send response
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Program deleted successfully",
    data: null,
  });
});

export const getAllPrograms = catchAsync(
  async (req: Request, res: Response) => {
    const {
      page = 1,
      limit = 10,
      search = "",
    } = req.query as { page?: string; limit?: string; search?: string };

    const skip = (Number(page) - 1) * Number(limit);
    const query = search ? { name: { $regex: search, $options: "i" } } : {};

    const programs = await Program.find(query)
      .populate("university", "name")
      .populate("category", "name")
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Program.countDocuments(query);

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Programs fetched successfully",
      data: programs,
      meta: {
        page: Number(page),
        limit: Number(limit),
        total,
      },
    });
  }
);
