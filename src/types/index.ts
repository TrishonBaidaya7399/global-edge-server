export interface JwtPayload {
  userId: string;
  email: string;
}

// Extend Express Request interface to include user property with JwtPayload
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
