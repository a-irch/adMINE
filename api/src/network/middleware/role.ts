import { NextFunction, Request, Response } from "express";

export const requireRole = (...allowedRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = (req as any).user;
        if (!user) return res.status(401).json({ message: "Not authenticated" });

        if (!allowedRoles.includes(user.role)) {
            return res.status(401).json({ message: "Forbidden: insufficient permissions" });
        }

        next();
    }
}