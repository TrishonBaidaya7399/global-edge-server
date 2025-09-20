import { Request, Response } from "express";
import httpStatus from "http-status";
import { Types } from "mongoose";
import catchAsync from "../../utils/catchAsync";
import { TCountry } from "./country.interface";
import AppError from "../../../errors/AppError";
import { Country } from "./country.model";
import University from "../university/university.model";
import slugify from "slugify";

interface GetCountriesQuery {
  page?: string;
  limit?: string;
  search?: string;
}

// Create Country
const createCountry = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body as TCountry;

  // Validate required fields
  if (!payload.name || !payload.code || !payload.phone_code) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Name, code, phone_code, and slug are required fields"
    );
  }

  if (payload.name) {
    payload.slug = slugify(payload.name, { trim: true });
  }

  // Check if country already exists
  const exists = await Country.findOne({
    $or: [{ name: payload.name }, { slug: payload.slug }],
  });
  if (exists) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Country with this name or slug already exists"
    );
  }

  // Create country
  const result = await Country.create({
    ...payload,
    is_active: payload.is_active ?? true,
  });

  // Send response
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Country created successfully",
    data: result,
  });
});

// Get Countries with Pagination and Search
const getCountries = catchAsync(async (req: Request, res: Response) => {
  const {
    page = "1",
    limit = "10",
    search = "",
  } = req.query as GetCountriesQuery;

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
      { code: { $regex: search, $options: "i" } },
      { slug: { $regex: search, $options: "i" } },
    ];
  }

  // Calculate skip value for pagination
  const skip = (pageNumber - 1) * limitNumber;

  // Fetch countries with pagination and search
  //   const countries = await Country.find(query)
  //     .skip(skip)
  //     .limit(limitNumber)
  //     .lean();

  const countries = await Country.aggregate([
    {
      $match: query,
    },
    {
      $lookup: {
        from: "universities",
        foreignField: "country",
        localField: "_id",
        as: "universities",
      },
    },
    {
      $addFields: {
        universities_count: { $size: "$universities" },
      },
    },
    {
      $project: {
        universities: 0,
      },
    },
    {
      $skip: skip,
    },
    {
      $limit: Number(limit),
    },
  ]);

  // Get total count for pagination metadata
  const total = await Country.countDocuments(query);

  // Calculate pagination metadata
  const totalPages = Math.ceil(total / limitNumber);

  // Send response
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Countries retrieved successfully",
    data: {
      countries,
      pagination: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages,
      },
    },
  });
});

// Update Country
const updateCountry = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body as Partial<TCountry>;

  // Validate ObjectId
  if (!Types.ObjectId.isValid(id)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid country ID format");
  }

  // Check if country exists
  const country = await Country.findById(id);
  if (!country) {
    throw new AppError(httpStatus.NOT_FOUND, "Country not found");
  }

  // Prevent duplicate name or slug
  if (payload.name || payload.slug) {
    const exists = await Country.findOne({
      $or: [{ name: payload.name }, { slug: payload.slug }],
      _id: { $ne: id },
    });
    if (exists) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Country with this name or slug already exists"
      );
    }
  }

  // Update country
  const result = await Country.findByIdAndUpdate(
    id,
    { ...payload, updatedAt: new Date() },
    { new: true, runValidators: true }
  );

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Country not found");
  }

  // Send response
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Country updated successfully",
    data: result,
  });
});

// Delete Country
const deleteCountry = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!Types.ObjectId.isValid(id)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid country ID format");
  }

  // Check if country exists
  const country = await Country.findById(id);
  if (!country) {
    throw new AppError(httpStatus.NOT_FOUND, "Country not found");
  }

  // Check for associated universities
  const associatedUniversities = await University.findOne({ country: id });
  if (associatedUniversities) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Cannot delete country with associated universities"
    );
  }

  // Delete country
  await Country.findByIdAndDelete(id);

  // Send response
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Country deleted successfully",
    data: null,
  });
});

export const countryController = {
  createCountry,
  getCountries,
  updateCountry,
  deleteCountry,
};
