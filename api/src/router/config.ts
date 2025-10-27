import { ConfigService } from "../services/config_service";
import { Router, Response, Request } from "express";

export const createConfigRouter = (configService : ConfigService) : Router => {
    const router = Router();

    router.get("/properties", async(req : Request, res : Response) => {
        try {
            const properties = configService.getParsedProperties();
            res.status(200).json(properties);
        } catch (error : any) {
            res.status(400).json({message : error.message});
        }
    });

    router.post("/properties", async(req : Request, res : Response) => {
        try {
            const properties = req.body;
            
            await configService.writeProperties(properties)
            res.status(200).json("Server properties well updated !");
        } catch (error : any) {
            res.status(400).json({message : error.message});
        }
    });

    router.get("/whitelist", async(req : Request, res : Response) => {
        try {
            const whitelist = configService.getWhiteList();
            res.status(200).json({"white-list" : whitelist});
        } catch (error : any) {
            res.status(400).json({message : error.message});
        }
    });

    return router;
}