import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/app-error";
import { HTTPSTATUS } from "../config/http.config";
import { ErrorCodeEnum } from "../enums/error-code.enum";

const verifyJwtToken = (token: string) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET as string);
  } catch {
    throw new AppError(
      "Invalid token",
      HTTPSTATUS.UNAUTHORIZED,
      ErrorCodeEnum.AUTH_INVALID_TOKEN
    );
  }
};

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyJwtToken(token);

    (req as any).user = decoded; // simple fix (later we improve typing)

    next();
  } catch (err) {
    next(err);
  }
};

export default authMiddleware;