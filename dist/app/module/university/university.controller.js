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
exports.getCities = exports.getSingleUniversityById = exports.getSingleUniversity = exports.getUniversities = exports.createUniversity = void 0;
const mongoose_1 = require("mongoose");
const university_model_1 = __importDefault(require("./university.model"));
const slugify_1 = __importDefault(require("slugify"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const AppError_1 = __importDefault(require("../../../errors/AppError"));
const http_status_1 = __importDefault(require("http-status"));
// Create University Controller
exports.createUniversity = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, short_name, country, city, state_province, logo_url, banner_image_url, website_url, established_year, university_type, accreditation, ranking_national, ranking_international, total_students, international_students, description, facilities, is_featured, is_active, } = req.body;
    //   const { email } = req.user;
    // Validate required fields
    if (!name || !short_name || !country || !city || !university_type) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Name, short_name, country, city, and university_type are required fields");
    }
    // Validate university_type
    const validUniversityTypes = ["public", "private", "international"];
    if (!validUniversityTypes.includes(university_type)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "University type must be one of: public, private, international");
    }
    // Validate ObjectId for country
    if (!mongoose_1.Types.ObjectId.isValid(country)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid country ID format");
    }
    const slug = (0, slugify_1.default)(name, { lower: true, trim: true });
    // Check if university already exists
    const exists = yield university_model_1.default.findOne({ slug: slug });
    if (exists) {
        throw new AppError_1.default(http_status_1.default.CONFLICT, "University already exists");
    }
    const university = new university_model_1.default({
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
        is_featured: is_featured !== null && is_featured !== void 0 ? is_featured : false,
        is_active: is_active !== null && is_active !== void 0 ? is_active : true,
    });
    // Save university to database
    const savedUniversity = yield university.save();
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "University created successfully",
        data: savedUniversity,
    });
}));
exports.getUniversities = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { page = "1", limit = "10", search = "", select, } = req.query;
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
    const universities = yield university_model_1.default.find(query)
        .populate("country") // Assuming country is a reference field
        .select(thisSelect)
        .skip(skip)
        .limit(limitNumber)
        .lean();
    // Get total count for pagination metadata
    const total = yield university_model_1.default.countDocuments(query);
    // Calculate pagination metadata
    const totalPages = Math.ceil(total / limitNumber);
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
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
}));
exports.getSingleUniversity = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { slug } = req.params;
    const university = yield university_model_1.default.findOne({ slug });
    return res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "University created successfully",
        data: university,
    });
}));
exports.getSingleUniversityById = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const university = yield university_model_1.default.findById(id);
    return res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "University created successfully",
        data: university,
    });
}));
exports.getCities = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const cities = yield university_model_1.default.distinct("city");
    console.log(cities);
    return res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Cities retrived successfully",
        data: cities,
    });
}));
