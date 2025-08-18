import { Request, Response } from "express";
import { Types } from "mongoose";
import { TUniversity } from "./university.interface";
import University from "./university.model";
import slugify from "slugify";
import catchAsync from "../../utils/catchAsync";
import AppError from "../../../errors/AppError";
import httpStatus from "http-status";

// Create University Controller
export const createUniversity = catchAsync(
  async (req: Request, res: Response) => {
    const payload = req.body as TUniversity;
    //   const { email } = req.user;

    // Validate required fields
    if (
      !payload.name ||
      !payload.short_name ||
      !payload.country ||
      !payload.city ||
      !payload.university_type
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Name, short_name, country, city, and university_type are required fields"
      );
    }

    // Validate university_type
    const validUniversityTypes = ["public", "private", "international"];
    if (!validUniversityTypes.includes(payload.university_type)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "University type must be one of: public, private, international"
      );
    }

    // Validate ObjectId for country
    if (!Types.ObjectId.isValid(payload.country)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid country ID format");
    }

    // Check if university already exists
    const exists = await University.findOne({ name: payload.name });
    if (exists) {
      throw new AppError(httpStatus.CONFLICT, "University already exists");
    }

    // Create university
    const result = await University.create({
      ...payload,
    });

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "University created successfully",
      data: result,
    });
  }
);

interface GetUniversitiesQuery {
  page?: string;
  limit?: string;
  search?: string;
}

export const getUniversities = catchAsync(
  async (req: Request, res: Response) => {
    const {
      page = "1",
      limit = "10",
      search = "",
    } = req.query as GetUniversitiesQuery;

    // Parse pagination parameters
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);

    if (isNaN(pageNumber) || pageNumber < 1) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid page number");
    }
    if (isNaN(limitNumber) || limitNumber < 1) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid limit value");
    }

    // Build query
    const query: any = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { short_name: { $regex: search, $options: "i" } },
      ];
    }

    // Calculate skip value for pagination
    const skip = (pageNumber - 1) * limitNumber;

    // Fetch universities with pagination and search
    const universities = await University.find(query)
      .populate("country") // Assuming country is a reference field
      .skip(skip)
      .limit(limitNumber)
      .lean();

    // Get total count for pagination metadata
    const total = await University.countDocuments(query);

    // Calculate pagination metadata
    const totalPages = Math.ceil(total / limitNumber);

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Universities retrieved successfully",
      data: {
        universities,
        pagination: {
          total,
          page: pageNumber,
          limit: limitNumber,
          totalPages,
        },
      },
    });
  }
);
