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
    const {
      name,
      short_name,
      country,
      city,
      state_province,
      logo_url,
      banner_image_url,
      website_url,
      established_year,
      university_type,
      accreditation,
      ranking_national,
      ranking_international,
      total_students,
      international_students,
      description,
      facilities,
      is_featured,
      is_active,
    } = req.body as TUniversity;
    //   const { email } = req.user;

    // Validate required fields
    if (!name || !short_name || !country || !city || !university_type) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Name, short_name, country, city, and university_type are required fields"
      );
    }

    // Validate university_type
    const validUniversityTypes = ["public", "private", "international"];
    if (!validUniversityTypes.includes(university_type)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "University type must be one of: public, private, international"
      );
    }

    // Validate ObjectId for country
    if (!Types.ObjectId.isValid(country)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid country ID format");
    }

    const slug = slugify(name, { lower: true, trim: true });
    // Check if university already exists
    const exists = await University.findOne({ slug: slug });
    if (exists) {
      throw new AppError(httpStatus.CONFLICT, "University already exists");
    }

    const university = new University({
      name,
      short_name,
      slug,
      country,
      city,
      state_province,
      logo_url,
      banner_image_url,
      website_url,
      established_year,
      university_type,
      accreditation,
      ranking_national,
      ranking_international,
      total_students,
      international_students,
      description,
      facilities,
      is_featured: is_featured ?? false,
      is_active: is_active ?? true,
    });

    // Save university to database
    const savedUniversity = await university.save();

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "University created successfully",
      data: savedUniversity,
    });
  }
);

interface GetUniversitiesQuery {
  page?: string;
  limit?: string;
  search?: string;
  select?: string;
}

export const getUniversities = catchAsync(
  async (req: Request, res: Response) => {
    const {
      page = "1",
      limit = "10",
      search = "",
      select,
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

    let thisSelect = "-__v";

    if (select) {
      thisSelect === select;
    }

    // Fetch universities with pagination and search
    const universities = await University.find(query)
      .populate("country") // Assuming country is a reference field
      .select(thisSelect)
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

export const getSingleUniversity = catchAsync(async (req, res) => {
  const { slug } = req.params;

  const university = await University.findOne({ slug });

  return res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "University created successfully",
    data: university,
  });
});
export const getSingleUniversityById = catchAsync(async (req, res) => {
  const { id } = req.params;

  const university = await University.findById(id);

  return res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "University created successfully",
    data: university,
  });
});

export const getCities = catchAsync(async (req, res) => {
  const cities = await University.distinct("city");

  console.log(cities);

  return res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Cities retrived successfully",
    data: cities,
  });
});
