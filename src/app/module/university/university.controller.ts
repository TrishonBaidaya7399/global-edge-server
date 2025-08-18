import { Request, Response } from "express";
import { Types } from "mongoose";
import { TUniversity } from "./university.interface";
import University from "./university.model";
import slugify from "slugify";

// Create University Controller
export const createUniversity = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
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

    // Validate required fields
    if (!name || !short_name || !country || !city || !university_type) {
      res.status(400).json({
        success: false,
        message:
          "Name, short_name, country, city, and university_type are required fields",
      });
      return;
    }

    // Validate university_type
    const validUniversityTypes = ["public", "private", "international"];
    if (!validUniversityTypes.includes(university_type)) {
      res.status(400).json({
        success: false,
        message:
          "University type must be one of: public, private, international",
      });
      return;
    }

    // Validate ObjectId for country
    if (!Types.ObjectId.isValid(country)) {
      res.status(400).json({
        success: false,
        message: "Invalid country ID format",
      });
      return;
    }

    // Create new university document
    const university = new University({
      name,
      slug: slugify(name, { trim: true, lower: true }),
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
      is_featured: is_featured ?? false,
      is_active: is_active ?? true,
    });

    // Save university to database
    const savedUniversity = await university.save();

    res.status(201).json({
      success: true,
      message: "University created successfully",
      data: savedUniversity,
    });
  } catch (error) {
    console.error("Error creating university:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
