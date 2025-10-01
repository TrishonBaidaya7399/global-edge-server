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
exports.getAllProgramSlugs = exports.getSearchPrograms = exports.getAllPrograms = exports.deleteProgram = exports.getProgramBySlug = exports.getProgramById = exports.updateProgram = exports.createProgram = void 0;
const http_status_1 = __importDefault(require("http-status"));
const mongoose_1 = require("mongoose");
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const AppError_1 = __importDefault(require("../../../errors/AppError"));
const program_mode_1 = require("./program.mode");
const slugify_1 = __importDefault(require("slugify"));
const fieldCategory_model_1 = require("../fieldCategory/fieldCategory.model");
const university_model_1 = __importDefault(require("../university/university.model"));
const mongodb_1 = require("mongodb");
exports.createProgram = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, process_time, work_permit, gpa_requirement, concentration, university, degree_type, category, description, overview, average_living_cost, duration_months, duration_display, study_mode, attendance_type, language_of_instruction, total_credits, application_fee, tuition_fee_local, tuition_fee_international, tuition_fee_currency, tuition_fee_period, intake_months, is_featured, is_active, tution_info, admission_requirements, language_requirements, faqs, } = req.body;
    // Validate required fields
    if (!name) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Name is required");
    }
    const slug = (0, slugify_1.default)(name, { trim: true });
    const exist = yield program_mode_1.Program.findOne({ slug });
    if (exist) {
        throw new AppError_1.default(http_status_1.default.CONFLICT, "Program already exist");
    }
    if (!university) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "University is required");
    }
    if (!degree_type) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Degree type is required");
    }
    if (!category) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Field subcategory is required");
    }
    if (!duration_months) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Duration months is required");
    }
    if (!gpa_requirement) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "GPA requirments information is required");
    }
    // Validate ObjectIds
    if (!mongoose_1.Types.ObjectId.isValid(university)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid university format");
    }
    if (!mongoose_1.Types.ObjectId.isValid(category)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid field subcategory format");
    }
    // Check if program already exists (e.g., same name and university)
    const exists = yield program_mode_1.Program.findOne({ name, university });
    if (exists) {
        throw new AppError_1.default(http_status_1.default.CONFLICT, "Program already exists");
    }
    // Create new program
    const program = new program_mode_1.Program({
        name,
        slug,
        concentration: concentration || "",
        university,
        degree_type,
        work_permit,
        gpa_requirement,
        process_time,
        category,
        description: description || "",
        overview: overview || "",
        duration_months: Number(duration_months),
        average_living_cost,
        duration_display: duration_display || "",
        study_mode: study_mode || "full-time",
        attendance_type: attendance_type || "on-campus",
        language_of_instruction: language_of_instruction || "English",
        total_credits: Number(total_credits) || 0,
        application_fee: Number(application_fee) || 0,
        tuition_fee_local: Number(tuition_fee_local) || 0,
        tuition_fee_international: Number(tuition_fee_international) || 0,
        tuition_fee_currency: tuition_fee_currency || "USD",
        tuition_fee_period: tuition_fee_period || "per_year",
        intake_months: intake_months || [],
        is_featured: is_featured !== null && is_featured !== void 0 ? is_featured : false,
        tution_info,
        is_active: is_active !== null && is_active !== void 0 ? is_active : true,
        admission_requirements: admission_requirements || [],
        language_requirements: language_requirements || [],
        faqs: faqs || [],
    });
    // Save to database
    const savedProgram = yield program.save();
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Program created successfully",
        data: savedProgram,
    });
}));
exports.updateProgram = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!mongoose_1.Types.ObjectId.isValid(id)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid program ID");
    }
    const program = yield program_mode_1.Program.findById(id);
    if (!program) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Program not found");
    }
    const { name, concentration, university, degree_type, work_permit, gpa_requirement, process_time, category, tution_info, description, overview, duration_months, duration_display, study_mode, attendance_type, language_of_instruction, total_credits, application_fee, tuition_fee_local, tuition_fee_international, tuition_fee_currency, tuition_fee_period, intake_months, is_featured, is_active, average_living_cost, admission_requirements, language_requirements, faqs, } = req.body;
    // Update fields if provided
    if (name)
        program.name = name;
    if (concentration !== undefined)
        program.concentration = concentration;
    if (university) {
        if (!mongoose_1.Types.ObjectId.isValid(university)) {
            throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid university format");
        }
        program.university = university;
    }
    if (degree_type)
        program.degree_type = degree_type;
    if (category) {
        if (!mongoose_1.Types.ObjectId.isValid(category)) {
            throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid field subcategory format");
        }
        program.category = category;
    }
    if (description !== undefined)
        program.description = description;
    if (process_time !== undefined)
        program.process_time = process_time;
    if (gpa_requirement !== undefined)
        program.gpa_requirement = gpa_requirement;
    if (work_permit !== undefined)
        program.work_permit = work_permit;
    if (average_living_cost !== undefined)
        program.average_living_cost = average_living_cost;
    if (tution_info !== undefined)
        program.tution_info = tution_info;
    if (overview !== undefined)
        program.overview = overview;
    if (duration_months)
        program.duration_months = Number(duration_months);
    if (duration_display !== undefined)
        program.duration_display = duration_display;
    if (study_mode)
        program.study_mode = study_mode;
    if (attendance_type)
        program.attendance_type = attendance_type;
    if (language_of_instruction)
        program.language_of_instruction = language_of_instruction;
    if (total_credits !== undefined)
        program.total_credits = Number(total_credits);
    if (application_fee !== undefined)
        program.application_fee = Number(application_fee);
    if (tuition_fee_local !== undefined)
        program.tuition_fee_local = Number(tuition_fee_local);
    if (tuition_fee_international !== undefined)
        program.tuition_fee_international = Number(tuition_fee_international);
    if (tuition_fee_currency)
        program.tuition_fee_currency = tuition_fee_currency;
    if (tuition_fee_period)
        program.tuition_fee_period = tuition_fee_period;
    if (intake_months)
        program.intake_months = intake_months;
    if (is_featured !== undefined)
        program.is_featured = is_featured;
    if (is_active !== undefined)
        program.is_active = is_active;
    if (admission_requirements)
        program.admission_requirements = admission_requirements;
    if (language_requirements)
        program.language_requirements = language_requirements;
    if (faqs)
        program.faqs = faqs;
    // Save updated program
    const updatedProgram = yield program.save();
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Program updated successfully",
        data: updatedProgram,
    });
}));
exports.getProgramById = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!mongoose_1.Types.ObjectId.isValid(id)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid program ID");
    }
    const program = yield program_mode_1.Program.findById(id)
        .populate("university", "name") // Assuming University model has 'name'
        .populate("category", "name"); // Assuming FieldCategory model has 'name'
    if (!program) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Program not found");
    }
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Program fetched successfully",
        data: program,
    });
}));
exports.getProgramBySlug = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { slug } = req.params;
    // const program = await Program.findOne({ slug })
    //   .populate({
    //     path: "university",
    //     populate: {
    //       path: "country", // field inside University schema
    //     },
    //   })
    //   .populate("category");
    const program = yield program_mode_1.Program.aggregate([
        {
            $match: { slug },
        },
        {
            $lookup: {
                from: "universities", // collection name of University
                localField: "university",
                foreignField: "_id",
                as: "university",
            },
        },
        { $unwind: { path: "$university", preserveNullAndEmptyArrays: true } }, // if university is always a single document
        // Lookup country inside university
        {
            $lookup: {
                from: "countries", // collection name of Country
                localField: "university.country",
                foreignField: "_id",
                as: "university.country",
            },
        },
        {
            $unwind: {
                path: "$university.country",
                preserveNullAndEmptyArrays: true,
            },
        }, // if country is always a single document
        // Lookup category
        {
            $lookup: {
                from: "fieldcategories", // collection name of Category
                localField: "category",
                foreignField: "_id",
                as: "category",
            },
        },
        { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
                from: "scholarships",
                localField: "_id",
                foreignField: "programs",
                as: "scholarships",
            },
        },
    ]);
    console.log({ program: (_a = program[0]) === null || _a === void 0 ? void 0 : _a.university });
    if (!program) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Program not found");
    }
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Program fetched successfully",
        data: program[0],
    });
}));
exports.deleteProgram = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    if (!mongoose_1.Types.ObjectId.isValid(id)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid program ID");
    }
    const program = yield program_mode_1.Program.findByIdAndDelete(id);
    if (!program) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Program not found");
    }
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Program deleted successfully",
        data: null,
    });
}));
exports.getAllPrograms = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { page = 1, limit = 10, degree_type, category, university, search = "", } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const query = {};
    if (search) {
        query.name = { $regex: search, $options: "i" };
    }
    if (degree_type && degree_type !== "all") {
        query.degree_type = degree_type;
    }
    if (category && category !== "all") {
        query.category = new mongodb_1.ObjectId(category);
    }
    if (university && university !== "all") {
        query.university = new mongodb_1.ObjectId(university);
    }
    const programs = yield program_mode_1.Program.find(query)
        .populate("university", "name")
        .populate("category", "name")
        .skip(skip)
        .limit(Number(limit))
        .sort({ createdAt: -1 });
    const total = yield program_mode_1.Program.countDocuments(query);
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Programs fetched successfully",
        data: programs,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
        },
    });
}));
exports.getSearchPrograms = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { fieldOfStudy, location, tuitionFeeMin, tuitionFeeMax, durationMax, durationMin, studyMode, attendance, degreeType, page = "1", limit = "10", sortBy = "duration", university = "", } = req.query;
    // Initialize aggregation pipeline
    const pipeline = [];
    // Step 3: Build the match stage for other filters
    const matchStage = { is_active: true }; // Only active programs
    // Step 1: Match FieldCategory by slug if fieldOfStudy is provided
    if (fieldOfStudy) {
        const category = yield fieldCategory_model_1.FieldCategory.findOne({ slug: fieldOfStudy });
        if (category) {
            matchStage.category = { $eq: category._id };
        }
        else {
            matchStage.category = { $eq: "no-cat" };
        }
    }
    // Step 2: Match University by city if location is provided
    if (location) {
        const university = yield university_model_1.default.findOne({ city: location });
        console.log({ university });
        if (university) {
            matchStage.university = { $eq: university._id };
        }
        else {
            matchStage.university = { $eq: "no-location" };
        }
    }
    if (tuitionFeeMin) {
        matchStage.tuition_fee_international = Object.assign(Object.assign({}, matchStage.tuition_fee_international), { $gte: Number(tuitionFeeMin) });
    }
    if (tuitionFeeMax) {
        matchStage.tuition_fee_international = Object.assign(Object.assign({}, matchStage.tuition_fee_international), { $lte: Number(tuitionFeeMax) });
    }
    if (durationMin) {
        matchStage.duration_months = Object.assign(Object.assign({}, matchStage.duration_months), { $gte: Number(durationMin) });
    }
    if (durationMax) {
        matchStage.duration_months = Object.assign(Object.assign({}, matchStage.duration_months), { $lte: Number(durationMax) });
    }
    if (studyMode) {
        matchStage.study_mode = { $eq: studyMode };
    }
    if (attendance) {
        matchStage.attendance_type = { $eq: attendance };
    }
    if (degreeType) {
        matchStage.degree_type = { $eq: degreeType };
    }
    pipeline.push({ $match: matchStage });
    // Step 4: Populate university and category
    pipeline.push({
        $lookup: {
            from: "universities",
            localField: "university",
            foreignField: "_id",
            as: "university",
        },
    }, { $unwind: "$university" }, {
        $lookup: {
            from: "fieldcategories",
            localField: "category",
            foreignField: "_id",
            as: "category",
        },
    }, { $unwind: "$category" });
    if (university) {
        pipeline.push({
            $match: {
                "university.slug": university,
            },
        });
    }
    // Step 5: Project fields
    pipeline.push({
        $project: {
            name: 1,
            slug: 1,
            concentration: 1,
            "university._id": 1,
            "university.name": 1,
            "university.city": 1,
            "university.slug": 1,
            degree_type: 1,
            "category._id": 1,
            "category.name": 1,
            "category.slug": 1,
            description: 1,
            overview: 1,
            duration_months: 1,
            duration_display: 1,
            study_mode: 1,
            attendance_type: 1,
            language_of_instruction: 1,
            total_credits: 1,
            application_fee: 1,
            tuition_fee_local: 1,
            tuition_fee_international: 1,
            tuition_fee_currency: 1,
            tuition_fee_period: 1,
            intake_months: 1,
            is_featured: 1,
            is_active: 1,
            gpa_requirement: 1,
            work_permit: 1,
            process_time: 1,
            admission_requirements: 1,
            language_requirements: 1,
            createdAt: 1,
            updatedAt: 1,
        },
    });
    // Step 6: Sorting
    const sortOptions = {};
    if (sortBy === "fee-low") {
        sortOptions.tuition_fee_international = 1;
    }
    else if (sortBy === "fee-high") {
        sortOptions.tuition_fee_international = -1;
    }
    else if (sortBy === "newest") {
        sortOptions.createdAt = -1;
    }
    else if (sortBy === "duration") {
        sortOptions.duration_months = 1;
    }
    else {
        sortOptions.createdAt = -1; // Default sort by creation date (newest first)
    }
    pipeline.push({ $sort: sortOptions });
    // Step 7: Pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;
    pipeline.push({ $skip: skip }, { $limit: limitNum });
    // Execute aggregation
    const programs = yield program_mode_1.Program.aggregate(pipeline);
    // Get total count for pagination
    const totalPipeline = [...pipeline];
    totalPipeline.pop(); // Remove $limit
    totalPipeline.pop(); // Remove $skip
    totalPipeline.push({ $count: "total" });
    const totalResult = yield program_mode_1.Program.aggregate(totalPipeline);
    const total = totalResult.length > 0 ? totalResult[0].total : 0;
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Programs fetched successfully",
        data: programs,
        pagination: {
            page: pageNum,
            limit: limitNum,
            total,
        },
    });
}));
exports.getAllProgramSlugs = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const programs = yield program_mode_1.Program.find().select("slug updatedAt");
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Program fetched successfully",
        data: programs,
    });
}));
