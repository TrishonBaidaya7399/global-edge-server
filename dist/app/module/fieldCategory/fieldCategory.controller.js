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
exports.deleteFieldCategory = exports.getAllFieldCategories = exports.getFieldCategory = exports.updateFieldCategory = exports.createFieldCategory = void 0;
const http_status_1 = __importDefault(require("http-status"));
const mongoose_1 = require("mongoose");
const slugify_1 = __importDefault(require("slugify"));
const fieldCategory_model_1 = require("./fieldCategory.model");
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const AppError_1 = __importDefault(require("../../../errors/AppError"));
// Create FieldCategory
exports.createFieldCategory = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, description, is_active } = req.body;
    const parent = req.body.parent;
    // Validate required fields
    if (!name) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Name is required");
    }
    // Validate parent_id if provided
    if (parent && !mongoose_1.Types.ObjectId.isValid(parent)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid parent_id format");
    }
    // Generate slug
    const slug = (0, slugify_1.default)(name, { lower: true, trim: true });
    // Check if slug already exists
    const exists = yield fieldCategory_model_1.FieldCategory.findOne({ slug });
    if (exists) {
        throw new AppError_1.default(http_status_1.default.CONFLICT, "Field category already exists");
    }
    // Create new field category
    const fieldCategory = new fieldCategory_model_1.FieldCategory({
        parent: parent || null,
        name,
        slug,
        description,
        is_active: is_active !== null && is_active !== void 0 ? is_active : true,
    });
    // Save to database
    const savedFieldCategory = yield fieldCategory.save();
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Field category created successfully",
        data: savedFieldCategory,
    });
}));
// Update FieldCategory
exports.updateFieldCategory = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { parent, name, description, is_active } = req.body;
    // Validate ID
    if (!mongoose_1.Types.ObjectId.isValid(id)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid field category ID");
    }
    // Validate parent_id if provided
    if (parent && !mongoose_1.Types.ObjectId.isValid(parent)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid parent_id format");
    }
    // Prevent self-referencing
    if (parent && parent === id) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Field category cannot be its own parent");
    }
    // Find existing category
    const fieldCategory = yield fieldCategory_model_1.FieldCategory.findById(id);
    if (!fieldCategory) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Field category not found");
    }
    // Generate new slug if name is provided
    let slug = fieldCategory.slug;
    if (name) {
        slug = (0, slugify_1.default)(name, { lower: true, trim: true });
        // Check if new slug already exists (excluding current document)
        const exists = yield fieldCategory_model_1.FieldCategory.findOne({ slug, _id: { $ne: id } });
        if (exists) {
            throw new AppError_1.default(http_status_1.default.CONFLICT, "Field category name already exists");
        }
    }
    // Update fields
    const updatedFields = {
        parent: parent !== undefined ? parent || null : fieldCategory.parent,
        name: name || fieldCategory.name,
        slug,
        description: description !== undefined ? description : fieldCategory.description,
        is_active: is_active !== undefined ? is_active : fieldCategory.is_active,
    };
    // Update category
    const updatedFieldCategory = yield fieldCategory_model_1.FieldCategory.findByIdAndUpdate(id, updatedFields, { new: true, runValidators: true });
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Field category updated successfully",
        data: updatedFieldCategory,
    });
}));
// Get FieldCategory (single)
exports.getFieldCategory = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    // Validate ID
    if (!mongoose_1.Types.ObjectId.isValid(id)) {
        throw new AppError_1.default(http_status_1.default.BAD_REQUEST, "Invalid field category ID");
    }
    // Find category with populated parent
    const fieldCategory = yield fieldCategory_model_1.FieldCategory.findById(id).populate("parent_id");
    if (!fieldCategory) {
        throw new AppError_1.default(http_status_1.default.NOT_FOUND, "Field category not found");
    }
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Field category retrieved successfully",
        data: fieldCategory,
    });
}));
// Get All FieldCategories
exports.getAllFieldCategories = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { select, tree = "true", } = req.query;
    const categories = yield fieldCategory_model_1.FieldCategory.find().select(select || "-__v");
    const buildCategory = (categories) => {
        const cats = [];
        for (const cat of categories) {
            if (cat.parent === null) {
                cats.push({
                    name: cat.name,
                    description: cat.description,
                    is_active: cat.is_active,
                    _id: cat._id,
                    slug: cat.slug,
                    parent: cat.parent,
                    subCategories: categories.filter((c) => { var _a; return ((_a = c.parent) === null || _a === void 0 ? void 0 : _a.toString()) === cat._id.toString(); }),
                });
            }
        }
        return cats;
    };
    const fieldCategories = tree !== "false" ? buildCategory(categories) : categories;
    // Send response
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Field categories retrieved successfully",
        data: fieldCategories,
    });
}));
exports.deleteFieldCategory = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    // const count = await Program.countDocuments({ _id: id });
    const count = 0;
    if (count > 0) {
        throw new AppError_1.default(http_status_1.default.CONFLICT, "This category is has related program. failed to delete");
    }
    const result = yield fieldCategory_model_1.FieldCategory.findByIdAndDelete(id);
    res.status(http_status_1.default.OK).json({
        success: true,
        statusCode: http_status_1.default.OK,
        message: "Field category deleted successfully",
        data: result,
    });
}));
