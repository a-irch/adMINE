import { Request, Response, NextFunction } from "express";
import logger from "../../config/logger";

export const logHandler = (req: Request, res: Response, _next: NextFunction) => {
    logger.info(`[${req.method}] ${req.originalUrl}`);
    _next();
}
