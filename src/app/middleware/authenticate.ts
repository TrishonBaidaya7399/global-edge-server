import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Define the secret key for JWT (should be stored in environment variables)
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// Extend Request interface to include user property
interface AuthRequest extends Request {
  user?: { userId: string; email: string };
}

// Authentication middleware
export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ message: "No token provided or invalid format" });
    }

    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      email: string;
    };

    // Attach user info to request
    req.user = { userId: decoded.userId, email: decoded.email };

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ message: "Token expired" });
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ message: "Invalid token" });
    }
    console.error("Authentication error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
