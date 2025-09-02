import AppError from "../../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import httpStatus from "http-status";

export const validateRecaptcha = catchAsync(async (req, res) => {
  try {
    const { token } = req.body;

    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: process.env.RCAPTCHA_SECRET_KEY as string,
          response: token,
        }),
      }
    );

    const validation = await response.json();

    if (validation.success) {
      return res.status(200).json({
        success: true,
        message: "Captcha verified",
      });
    }
  } catch (err) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Failed to verify captcha");
  }
});
