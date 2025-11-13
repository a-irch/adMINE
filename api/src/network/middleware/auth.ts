import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "../../config/config";

const JWT_SECRET = config.jwt_secret

export const verifyAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    if (!token) throw new Error();
    const payload = jwt.verify(token, JWT_SECRET!);
    (req as any).user = payload; 
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid or expired token" });
  }
};