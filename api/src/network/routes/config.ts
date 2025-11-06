import { Router } from "express";
import { ConfigService } from "../../core/services/config";

export const createConfigRouter = (configService: ConfigService): Router => {
    const router = Router();

    router.get("/properties", async (_req, res) => {
        const properties = configService.getParsedProperties();
        res.status(200).json(properties);
    });

    router.post("/properties", async (req, res) => {
        await configService.writeProperties(req.body);
        res.status(200).json({ message: "Server properties updated successfully" });
    });

    router.get("/whitelist", async (_req, res) => {
        const whitelist = configService.getWhiteList();
        res.status(200).json({ "white-list": whitelist });
    });

    return router;
};
