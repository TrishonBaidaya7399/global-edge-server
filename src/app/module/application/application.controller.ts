import { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import Application from "./application.model";

export const submitApplication = catchAsync(
  async (req: Request, res: Response) => {
    const payload = req.body;

    // Validate required fields
    if (
      !payload.name ||
      !payload.email ||
      !payload.country ||
      !payload.program
      // !payload.university
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "All required fields must be provided"
      );
    }

    // Create application
    const result = await Application.create({
      ...payload,
      status: "pending", // Default status
      is_active: true,
    });

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Application submitted successfully",
      data: result,
    });
  }
);

export const getAllApplications = catchAsync(
  async (req: Request, res: Response) => {
    const {
      page = 1,
      limit = 10,
      startDate,
      endDate,
      program,
      status,
    } = req.query;
    const query: any = { is_active: true };

    // Date filter
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string),
      };
    }

    if (program && program !== "all") {
      query.program = { $eq: program };
    }

    if (status && status !== "all") {
      query.status = { $eq: status };
    }

    const result = await Application.find(query)
      .populate("country program university")
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Application.countDocuments(query);

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Applications retrieved successfully",
      data: result,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  }
);

export const deleteApplication = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await Application.findByIdAndUpdate(
      id,
      { is_active: false },
      { new: true }
    );

    if (!result) {
      throw new AppError(httpStatus.NOT_FOUND, "Application not found");
    }

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Application deleted successfully",
      data: result,
    });
  }
);

export const updateApplication = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const payload = req.body;

    if (
      payload.status &&
      !["pending", "approved", "rejected"].includes(payload.status)
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Status must be pending, approved, or rejected"
      );
    }

    const result = await Application.findByIdAndUpdate(
      id,
      { ...payload },
      { new: true, runValidators: true }
    );

    if (!result) {
      throw new AppError(httpStatus.NOT_FOUND, "Application not found");
    }

    res.status(httpStatus.OK).json({
      success: true,
      statusCode: httpStatus.OK,
      message: "Application updated successfully",
      data: result,
    });
  }
);
