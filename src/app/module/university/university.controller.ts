import { Request, Response } from "express";
import { Types } from "mongoose";
import { TUniversity } from "./university.interface";
import University from "./university.model";
import slugify from "slugify";
import catchAsync from "../../utils/catchAsync";
import AppError from "../../../errors/AppError";
import httpStatus from "http-status";
import { Program } from "../program/program.mode";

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

export const updateUniversity = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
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
    } = req.body as Partial<TUniversity>;

    // Validate ID format
    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Invalid university ID format"
      );
    }

    // Check if university exists
    const university = await University.findById(id);
    if (!university) {
      throw new AppError(httpStatus.NOT_FOUND, "University not found");
    }

    // Validate university_type if provided
    if (university_type) {
      const validUniversityTypes = ["public", "private", "international"];
      if (!validUniversityTypes.includes(university_type)) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "University type must be one of: public, private, international"
        );
      }
    }

    // Validate country ID if provided
    if (country && !Types.ObjectId.isValid(country)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid country ID format");
    }

    // Update fields
    if (name) university.name = name;
    if (short_name) university.short_name = short_name;
    if (country) university.country = country;
    if (city) university.city = city;
    if (state_province) university.state_province = state_province;
    if (logo_url) university.logo_url = logo_url;
    if (banner_image_url) university.banner_image_url = banner_image_url;
    if (website_url) university.website_url = website_url;
    if (established_year) university.established_year = established_year;
    if (university_type) university.university_type = university_type;
    if (accreditation) university.accreditation = accreditation;
    if (ranking_national) university.ranking_national = ranking_national;
    if (ranking_international)
      university.ranking_international = ranking_international;
    if (total_students) university.total_students = total_students;
    if (international_students)
      university.international_students = international_students;
    if (description) university.description = description;
    if (facilities) university.facilities = facilities;
    if (typeof is_featured === "boolean") university.is_featured = is_featured;
    if (typeof is_active === "boolean") university.is_active = is_active;

    // Save updated university
    const updatedUniversity = await university.save();

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "University updated successfully",
      data: updatedUniversity,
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
      .sort({ createdAt: -1 })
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

export const deleteUniversity = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    // Validate ID format
    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Invalid university ID format"
      );
    }

    // Check if university exists
    const university = await University.findById(id);
    if (!university) {
      throw new AppError(httpStatus.NOT_FOUND, "University not found");
    }

    // Check if there are any programs associated with this university
    const programCount = await Program.countDocuments({ university: id });
    if (programCount > 0) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        `Cannot delete university because it has ${programCount} associated program(s)`
      );
    }

    // Delete the university
    await University.findByIdAndDelete(id);

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "University deleted successfully",
      data: null,
    });
  }
);
