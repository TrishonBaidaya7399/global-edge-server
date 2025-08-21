import { Request, Response } from "express";
import httpStatus from "http-status";
import { Types } from "mongoose";
import slugify from "slugify";
import { FieldCategory } from "./fieldCategory.model";
import { IFieldCategory } from "./fieldCategory.interface";
import catchAsync from "../../utils/catchAsync";
import AppError from "../../../errors/AppError";

// Create FieldCategory
export const createFieldCategory = catchAsync(
  async (req: Request, res: Response) => {
    const { parent_id, name, description, sort_order, is_active } = req.body;

    // Validate required fields
    if (!name) {
      throw new AppError(httpStatus.BAD_REQUEST, "Name is required");
    }

    // Validate parent_id if provided
    if (parent_id && !Types.ObjectId.isValid(parent_id)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid parent_id format");
    }

    // Generate slug
    const slug = slugify(name, { lower: true, trim: true });

    // Check if slug already exists
    const exists = await FieldCategory.findOne({ slug });
    if (exists) {
      throw new AppError(httpStatus.CONFLICT, "Field category already exists");
    }

    // Create new field category
    const fieldCategory = new FieldCategory({
      parent_id: parent_id || null,
      name,
      slug,
      description,
      sort_order: sort_order ?? 0,
      is_active: is_active ?? true,
    });

    // Save to database
    const savedFieldCategory = await fieldCategory.save();

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Field category created successfully",
      data: savedFieldCategory,
    });
  }
);

// Update FieldCategory
export const updateFieldCategory = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const { parent_id, name, description, sort_order, is_active } = req.body;

    // Validate ID
    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid field category ID");
    }

    // Validate parent_id if provided
    if (parent_id && !Types.ObjectId.isValid(parent_id)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid parent_id format");
    }

    // Prevent self-referencing
    if (parent_id && parent_id === id) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Field category cannot be its own parent"
      );
    }

    // Find existing category
    const fieldCategory = await FieldCategory.findById(id);
    if (!fieldCategory) {
      throw new AppError(httpStatus.NOT_FOUND, "Field category not found");
    }

    // Generate new slug if name is provided
    let slug = fieldCategory.slug;
    if (name) {
      slug = slugify(name, { lower: true, trim: true });
      // Check if new slug already exists (excluding current document)
      const exists = await FieldCategory.findOne({ slug, _id: { $ne: id } });
      if (exists) {
        throw new AppError(
          httpStatus.CONFLICT,
          "Field category name already exists"
        );
      }
    }

    // Update fields
    const updatedFields: Partial<IFieldCategory> = {
      parent_id:
        parent_id !== undefined ? parent_id || null : fieldCategory.parent_id,
      name: name || fieldCategory.name,
      slug,
      description:
        description !== undefined ? description : fieldCategory.description,
      sort_order:
        sort_order !== undefined ? sort_order : fieldCategory.sort_order,
      is_active: is_active !== undefined ? is_active : fieldCategory.is_active,
    };

    // Update category
    const updatedFieldCategory = await FieldCategory.findByIdAndUpdate(
      id,
      updatedFields,
      { new: true, runValidators: true }
    );

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Field category updated successfully",
      data: updatedFieldCategory,
    });
  }
);

// Get FieldCategory (single)
export const getFieldCategory = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    // Validate ID
    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid field category ID");
    }

    // Find category with populated parent
    const fieldCategory = await FieldCategory.findById(id).populate(
      "parent_id"
    );
    if (!fieldCategory) {
      throw new AppError(httpStatus.NOT_FOUND, "Field category not found");
    }

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Field category retrieved successfully",
      data: fieldCategory,
    });
  }
);

// Get All FieldCategories
export const getAllFieldCategories = catchAsync(
  async (req: Request, res: Response) => {
    // Get query parameters for filtering and sorting
    const { is_active, parent_id } = req.query;

    // Build query
    const query: any = {};
    if (is_active !== undefined) {
      query.is_active = is_active === "true";
    }
    if (parent_id === "null") {
      query.parent_id = null;
    } else if (parent_id && Types.ObjectId.isValid(parent_id as string)) {
      query.parent_id = parent_id;
    }

    // Fetch categories with populated parent
    const fieldCategories = await FieldCategory.find(query)
      .populate("parent_id")
      .sort({ sort_order: 1, createdAt: -1 });

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Field categories retrieved successfully",
      data: fieldCategories,
    });
  }
);
