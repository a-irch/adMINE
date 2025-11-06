import { Request, Response, Router } from "express";
import { PlayerService } from "../../core/services/player";

export const createPlayerRouter = (playerService: PlayerService): Router => {
    const router = Router();

    /* KICK */
    router.post("/kick", async (req: Request, res: Response) => {
        const { player, reason } = req.body;
        if (!player) throw new Error("Player name is required.");
        await playerService.kickPlayer(player, reason);
        res.status(200).json({ message: `Player ${player} has been kicked.` });
    });

    /* OPERATORS */
    router.get("/op", async (req: Request, res : Response) => {
        const opList = await playerService.getOppedList();
        res.status(200).json(opList);
    });

    router.post("/op", async (req: Request, res: Response) => {
        const { player } = req.body;
        if (!player) throw new Error("Player name is required.");
        await playerService.addOp(player);
        res.status(200).json({ message: `Player ${player} is now an operator.` });
    });

    router.delete("/op", async (req: Request, res: Response) => {
        const { player } = req.body;
        if (!player) throw new Error("Player name is required.");
        await playerService.removeOp(player);
        res.status(200).json({ message: `Player ${player} is no longer an operator.` });
    });

    /* BANNED PLAYERS */
    router.get("/ban", async (_req: Request, res: Response) => {
        const banned = await playerService.getBannedPlayers();
        res.status(200).json(banned);
    });

    router.post("/ban", async (req: Request, res: Response) => {
        const { player, reason } = req.body;
        if (!player) throw new Error("Player name is required.");
        await playerService.banPlayer(player, reason);
        res.status(200).json({ message: `Player ${player} is now banned.` });
    });

    router.delete("/ban", async (req: Request, res: Response) => {
        const { player } = req.body;
        if (!player) throw new Error("Player name is required.");
        await playerService.unbanPlayer(player);
        res.status(200).json({ message: `Player ${player} is now unbanned.` });
    });

    /* BANNED IPs */
    router.get("/ban-ip", async (req: Request, res: Response) => {
        const bannedIps = await playerService.getBannedIps();
        res.status(200).json(bannedIps);
    });

    router.post("/ban-ip", async (req: Request, res: Response) => {
        const { ip, reason } = req.body;
        if (!ip) throw new Error("IP address is required.");
        await playerService.banIp(ip, reason);
        res.status(200).json({ message: `IP ${ip} is now banned.` });
    });

    router.delete("/ban-ip", async (req: Request, res: Response) => {
        const { ip } = req.body;
        if (!ip) throw new Error("IP address is required.");
        await playerService.unbanIp(ip);
        res.status(200).json({ message: `IP ${ip} is now unbanned.` });
    });

    return router;
};
