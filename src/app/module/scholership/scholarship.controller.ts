import { Request, Response } from "express";
import mongoose from "mongoose";
import { IScholarship, Scholarship } from "./scholarship.model";
import slugify from "slugify";

// Add a new scholarship
export const addScholarship = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const scholarshipData: IScholarship = req.body;

    console.log({ scholarshipData });

    // Validate programs array if provided
    if (scholarshipData.programs && scholarshipData.programs.length > 0) {
      const invalidIds = scholarshipData.programs.filter(
        (id) => !mongoose.Types.ObjectId.isValid(id)
      );
      if (invalidIds.length > 0) {
        res.status(400).json({ message: "Invalid program IDs provided" });
        return;
      }
    }

    const newScholarship = new Scholarship({
      ...scholarshipData,
      slug: slugify(scholarshipData?.title),
    });
    const savedScholarship = await newScholarship.save();
    res.status(201).json({
      message: "Scholarship created successfully",
      data: savedScholarship,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating scholarship",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

// Delete a scholarship by ID
export const deleteScholarship = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: "Invalid scholarship ID" });
      return;
    }

    const deletedScholarship = await Scholarship.findByIdAndDelete(id);
    if (!deletedScholarship) {
      res.status(404).json({ message: "Scholarship not found" });
      return;
    }

    res.status(200).json({
      message: "Scholarship deleted successfully",
      data: deletedScholarship,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting scholarship",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

// Update a scholarship by ID
export const updateScholarship = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: "Invalid scholarship ID" });
      return;
    }

    const updateData: Partial<IScholarship> = req.body;

    // Validate programs array if provided in update
    if (updateData.programs && updateData.programs.length > 0) {
      const invalidIds = updateData.programs.filter(
        (id) => !mongoose.Types.ObjectId.isValid(id)
      );
      if (invalidIds.length > 0) {
        res.status(400).json({ message: "Invalid program IDs provided" });
        return;
      }
    }

    const updatedScholarship = await Scholarship.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedScholarship) {
      res.status(404).json({ message: "Scholarship not found" });
      return;
    }

    res.status(200).json({
      message: "Scholarship updated successfully",
      data: updatedScholarship,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating scholarship",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

// Get a scholarship by ID
export const getScholarshipById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: "Invalid scholarship ID" });
      return;
    }

    const scholarship = await Scholarship.findById(id)
      .populate("university", "name") // Populate university name
      .populate("programs", "name"); // Populate multiple program names
    if (!scholarship) {
      res.status(404).json({ message: "Scholarship not found" });
      return;
    }

    res.status(200).json({
      message: "Scholarship retrieved successfully",
      data: scholarship,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving scholarship",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
// Get a scholarship by slug
export const getScholarshipBySlug = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { slug } = req.params;
    if (!mongoose.Types.ObjectId.isValid(slug)) {
      res.status(400).json({ message: "Invalid scholarship ID" });
      return;
    }

    const scholarship = await Scholarship.findOne({slug})
      .populate("university", "name") 
      .populate("programs", "name"); 
    if (!scholarship) {
      res.status(404).json({ message: "Scholarship not found" });
      return;
    }

    res.status(200).json({
      message: "Scholarship retrieved successfully",
      data: scholarship,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving scholarship",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

// Get all scholarships with optional filters
export const getAllScholarships = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      university,
      type,
      country,
      program,
      page = 1,
      limit = 10,
    } = req.query;

    // Convert page and limit to numbers
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);

    // Validate pagination parameters
    if (pageNum < 1 || limitNum < 1) {
      res.status(400).json({
        message:
          "Invalid pagination parameters. Page must be >= 1, limit must be between 1 and 100",
      });
      return;
    }

    const query: any = {};

    if (university) query.university = university;
    if (type) query.type = type;
    if (country) query.country = country;
    if (program) query.programs = program;

    // Calculate skip value for pagination
    const skip = (pageNum - 1) * limitNum;

    // Get total count for pagination metadata
    const totalCount = await Scholarship.countDocuments(query);
    const totalPages = Math.ceil(totalCount / limitNum);

    const scholarships = await Scholarship.find(query)
      .populate("university", "name slug")
      .populate("programs", "name slug")
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      message: "Scholarships retrieved successfully",
      data: scholarships,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalCount,
        hasNextPage: pageNum < totalPages,
        hasPrevPage: pageNum > 1,
        limit: limitNum,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving scholarships",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
