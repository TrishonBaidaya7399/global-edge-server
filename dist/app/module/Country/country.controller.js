"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.countryController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const mongoose_1 = require("mongoose");
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const AppError_1 = __importDefault(require("../../../errors/AppError"));
const country_model_1 = require("./country.model");
const university_model_1 = __importDefault(require("../university/university.model"));
const slugify_1 = __importDefault(require("slugify"));
// Create Country
const createCountry = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const payload = req.body;
    // Validate required fields
    if (!payload.name || !payload.code || !payload.phone_code) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Name, code, phone_code, and slug are required fields");
    }
    if (payload.name) {
        payload.slug = (0, slugify_1.default)(payload.name, { trim: true });
    }
    // Check if country already exists
    const exists = yield country_model_1.Country.findOne({
        $or: [{ name: payload.name }, { slug: payload.slug }],
    });
    if (exists) {
        throw new AppError_1.default(http_status_1.default.CONFLICT, "Country with this name or slug already exists");
    }
    // Create country
    const result = yield country_model_1.Country.create(Object.assign(Object.assign({}, payload), { is_active: (_a = payload.is_active) !== null && _a !== void 0 ? _a : true }));
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Country created successfully",
        data: result,
    });
}));
// Get Countries with Pagination and Search
const getCountries = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { page = "1", limit = "10", search = "", } = req.query;
    // Parse pagination parameters
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);
    if (isNaN(pageNumber) || pageNumber < 1) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid page number");
    }
    if (isNaN(limitNumber) || limitNumber < 1) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid limit value");
    }
    // Build query
    const query = {};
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
    const countries = yield country_model_1.Country.aggregate([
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
    const total = yield country_model_1.Country.countDocuments(query);
    // Calculate pagination metadata
    const totalPages = Math.ceil(total / limitNumber);
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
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
}));
// Update Country
const updateCountry = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const payload = req.body;
    // Validate ObjectId
    if (!mongoose_1.Types.ObjectId.isValid(id)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid country ID format");
    }
    // Check if country exists
    const country = yield country_model_1.Country.findById(id);
    if (!country) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Country not found");
    }
    // Prevent duplicate name or slug
    if (payload.name || payload.slug) {
        const exists = yield country_model_1.Country.findOne({
            $or: [{ name: payload.name }, { slug: payload.slug }],
            _id: { $ne: id },
        });
        if (exists) {
            throw new AppError_1.default(http_status_1.default.CONFLICT, "Country with this name or slug already exists");
        }
    }
    // Update country
    const result = yield country_model_1.Country.findByIdAndUpdate(id, Object.assign(Object.assign({}, payload), { updatedAt: new Date() }), { new: true, runValidators: true });
    if (!result) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Country not found");
    }
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Country updated successfully",
        data: result,
    });
}));
// Delete Country
const deleteCountry = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    // Validate ObjectId
    if (!mongoose_1.Types.ObjectId.isValid(id)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid country ID format");
    }
    // Check if country exists
    const country = yield country_model_1.Country.findById(id);
    if (!country) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Country not found");
    }
    // Check for associated universities
    const associatedUniversities = yield university_model_1.default.findOne({ country: id });
    if (associatedUniversities) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Cannot delete country with associated universities");
    }
    // Delete country
    yield country_model_1.Country.findByIdAndDelete(id);
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Country deleted successfully",
        data: null,
    });
}));
exports.countryController = {
    createCountry,
    getCountries,
    updateCountry,
    deleteCountry,
};
