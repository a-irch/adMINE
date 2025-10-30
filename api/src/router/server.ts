import { Router, Request, Response } from "express";
import { MinecraftServer } from "../services/minecraft_server";

export const createServerRouter = (mcServer : MinecraftServer) : Router => {
    const router = Router();

    router.get("/status", (req : Request, res : Response) => {
        res.status(200).json({
            status: mcServer.getStatus(),
            lastStart : mcServer.getLastStart(),
            lastStop : mcServer.getLastStop()
        });
    });

    router.get("/resources", async (req : Request, res : Response) => {
        try {
            const result = await mcServer.getResources();
            res.status(200).json({resourcesUsage : result});
        } catch (error : any) {
            res.status(400).json({message: error.message})
        }
    })

    router.get("/storage", async (req: Request, res: Response) => {
        try {
            const size = await mcServer.getStorageUsage();
            res.status(200).json(size)
        } catch (error : any) {
            res.status(400).json({message : error.message})
        }
    })

    router.post("/start", async (req: Request, res: Response) => {
        try {
            const { init_memory, max_memory } = req.body;
            await mcServer.start(init_memory, max_memory);

            res.status(202).json({message: "Minecraft server starting..."})
        } catch (error: any) {
            res.status(400).json({message: error.message});
        }
    });

    router.post("/stop", async (req : Request, res : Response) => {
        try {
            await mcServer.stop();
            res.status(202).json({message: "Minecraft server stopping"});
        } catch (error: any) {
            res.status(400).json({message: error.message})
        }
    });

    router.post("/command", (req : Request, res : Response) => {
        const { command } = req.body;

        if (!command) {
            return res.status(400).json({message: "Command is required."});
        }
        try {
            mcServer.sendCommand(command);
            res.status(202).json({message: "Command send to server"});
        } catch (error: any) {
            res.status(400).json({message: error.message})
        }
    });

    return router;
}