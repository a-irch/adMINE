import logger from "../../config/logger";

export abstract class BaseService {
    protected readonly logger = logger;

    protected logInfo(message: string, data?: any): void {
        this.logger.info(`[${this.constructor.name}] ${message}`, data ?? "");
    }

    protected logWarn(message: string, data?: any): void {
        this.logger.warn(`[${this.constructor.name}] ${message}`, data ?? "");
    }

    protected logError(message: string, error?: any): never {
        this.logger.error(`[${this.constructor.name}] ${message}`, error ?? "");
        throw new Error(String(error));
    }
}
