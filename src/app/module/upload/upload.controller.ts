import catchAsync from "../../utils/catchAsync";

const uploadImage = catchAsync(async (req, res) => {
  try {
    const file: any = req.file;

    return res.status(200).json({
      message: "Scholarship retrieved successfully",
      data: {
        fileUrl: file.location,
      },
    });
  } catch (err) {
    return res.status(400).json({
      message: "Failed to upload image",
    });
  }
});

export const uploadController = {
  uploadImage,
};
