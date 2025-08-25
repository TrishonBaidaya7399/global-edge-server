import { Request, Response } from "express";
import httpStatus from "http-status";
import { IfAny, Types } from "mongoose";
import slugify from "slugify";
import { FieldCategory } from "./fieldCategory.model";
import { IFieldCategory } from "./fieldCategory.interface";
import catchAsync from "../../utils/catchAsync";
import AppError from "../../../errors/AppError";

// Create FieldCategory
export const createFieldCategory = catchAsync(
  async (req: Request, res: Response) => {
    const { name, description, is_active } = req.body;
    const parent = req.body.parent;

    // Validate required fields
    if (!name) {
      throw new AppError(httpStatus.BAD_REQUEST, "Name is required");
    }

    // Validate parent_id if provided
    if (parent && !Types.ObjectId.isValid(parent)) {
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
      parent: parent || null,
      name,
      slug,
      description,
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
    const { parent, name, description, is_active } = req.body;

    // Validate ID
    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid field category ID");
    }

    // Validate parent_id if provided
    if (parent && !Types.ObjectId.isValid(parent)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid parent_id format");
    }

    // Prevent self-referencing
    if (parent && parent === id) {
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
      parent: parent !== undefined ? parent || null : fieldCategory.parent,
      name: name || fieldCategory.name,
      slug,
      description:
        description !== undefined ? description : fieldCategory.description,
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

interface IFieldWithChild extends IFieldCategory {
  subCategories?: IFieldCategory[];
}

// Get All FieldCategories
export const getAllFieldCategories = catchAsync(
  async (req: Request, res: Response) => {
    const {
      select,
      tree = "true",
    }: { select?: string; tree?: "true" | "false" } = req.query;

    const categories = await FieldCategory.find().select(select || "-__v");

    const buildCategory = (categories: IFieldCategory[]) => {
      const cats: IFieldWithChild[] = [];

      for (const cat of categories) {
        if (cat.parent === null) {
          cats.push({
            name: cat.name,
            description: cat.description,
            is_active: cat.is_active,
            _id: cat._id,
            slug: cat.slug,
            parent: cat.parent,
            subCategories: categories.filter(
              (c) => c.parent?.toString() === cat._id.toString()
            ),
          });
        }
      }

      return cats;
    };

    const fieldCategories =
      tree !== "false" ? buildCategory(categories) : categories;

    // Send response
    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Field categories retrieved successfully",
      data: fieldCategories,
    });
  }
);

export const deleteFieldCategory = catchAsync(async (req, res) => {
  const id = req.params.id;

  // const count = await Program.countDocuments({ _id: id });
  const count = 0;

  if (count > 0) {
    throw new AppError(
      httpStatus.CONFLICT,
      "This category is has related program. failed to delete"
    );
  }

  const result = await FieldCategory.findByIdAndDelete(id);

  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Field category deleted successfully",
    data: result,
  });
});
