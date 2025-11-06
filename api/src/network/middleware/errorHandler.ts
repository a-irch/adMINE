import { Request, Response, NextFunction } from "express";
import logger from "../../config/logger";

export function errorHandler(err: any, req: Request, res: Response, _next: NextFunction) {
    const status = err.status || 500;
    const message = err.message || "Internal Server Error";

    logger.error(`[${req.method}] ${req.originalUrl} -> ${message}`);

    res.status(status).json({
        error: message,
    });
}
