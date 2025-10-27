import { Router, Request, Response } from "express";
import { PlayerService } from "../services/player_service";


export const createPlayerRouter = (playerService : PlayerService) : Router => {
    const router = Router();

    router.get('/op', async (req : Request, res : Response) => {
        try {
            const opList = await playerService.getOppedList();

            res.status(200).json(opList);
        } catch (error: any) {
            res.status(500).json({message : error.message})
        }
    }) 

    router.post('/op', async (req : Request, res : Response) => {
        try {
            const { player } = req.body;
            if (!player) {
                return res.status(400).json({ message: "Player name is required." });
            }

            await playerService.addOp(player);
            res.status(200).json({message : `Player ${player} is now a server operator`});
        } catch (error: any) {
            res.status(400).json({message : error.message});
        }
    })

    router.delete('/op', async (req : Request, res : Response) => {
        try {
            const { player } = req.body;
            if (!player) {
                return res.status(400).json({ message: "Player name is required." });
            }

            await playerService.removeOp(player);
            res.status(200).json({message : `Player ${player} is no longer a server operator`});
        } catch (error: any) {
            res.status(400).json({message : error.message});
        }
    })
    
    router.get('/ban', async (req : Request, res : Response) => {
            try {
                const banPlayer = await playerService.getBannedPlayers();

                res.status(200).json(banPlayer);
            } catch (error: any) {
                res.status(500).json({message : error.message})
            }
    });

    router.post('/ban', async (req : Request, res : Response) => {
        try {
            const { player, reason } = req.body;
            if (!player) {
                return res.status(400).json({ message: "Player name is required." });
            }

            await playerService.banPlayer(player, reason);
            res.status(200).json({message : `Player ${player} is now banned`});
        } catch (error: any) {
            res.status(400).json({message : error.message});
        }
    });

    router.delete('/ban', async (req : Request, res : Response) => {
        try {
            const { player } = req.body;
            if (!player) {
                return res.status(400).json({ message: "Player name is required." });
            }

            await playerService.unbanPlayer(player);
            res.status(200).json({message : `Player ${player} is now unbanned`});
        } catch (error: any) {
            res.status(400).json({message : error.message});
        }
    });

    router.get('/ban-ip', async (req: Request, res: Response) => {
        try {
            const banIpList = await playerService.getBannedIps();
            res.status(200).json(banIpList);
        } catch (error: any) {
            res.status(500).json({ message: error.message });
        }
    });

    router.post('/ban-ip', async (req: Request, res: Response) => {
        try {
            const { ip, reason } = req.body;
            if (!ip) {
                return res.status(400).json({ message: "IP address is required." });
            }
            await playerService.banIp(ip, reason);
            res.status(200).json({ message: `IP ${ip} is now banned` });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    });

    router.delete('/ban-ip', async (req: Request, res: Response) => {
        try {
            const { ip } = req.body;
            if (!ip) {
                return res.status(400).json({ message: "IP address is required." });
            }
            await playerService.unbanIp(ip);
            res.status(200).json({ message: `IP ${ip} is now unbanned` });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    })

    return router;
}

