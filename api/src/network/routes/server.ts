import { Request, Response, Router } from "express";
import { MinecraftServer } from "../../core/minecraft_server";

export const createServerRouter = (mcServer: MinecraftServer): Router => {
    const router = Router();

    router.get("/status", (req: Request, res : Response) => {
        res.status(200).json({ status: mcServer.getStatus() });
    });

    router.post("/start", async (req: Request, res : Response) => {
        const { init_memory, max_memory } = req.body;
        await mcServer.start(init_memory, max_memory);
        res.status(202).json({ message: "Minecraft server starting..." });
    });

    router.post("/restart", async (req: Request, res : Response) => {
        const { init_memory, max_memory } = req.body;
        await mcServer.restart(init_memory, max_memory);
        res.status(202).json({ message: "Minecraft server restarting..." });
    });

    router.post("/stop", async (req: Request, res : Response) => {
        await mcServer.stop();
        res.status(202).json({ message: "Minecraft server stopping..." });
    });

    router.post("/command", async (req: Request, res : Response) => {
        const { command } = req.body;
        if (!command) throw new Error("Command is required.");
        await mcServer.sendCommand(command);
        res.status(202).json({ message: "Command sent to server" });
    });

    return router;
};
