import { Router } from "express";
import { GameService } from "../../core/services/game";

export const createGameRouter = (gameService: GameService): Router => {
    const router = Router();

    router.get("/players", async (_req, res) => {
        const players = await gameService.getPlayers();
        res.status(200).json({ players });
    });

    router.get("/time", async (_req, res) => {
        const time = await gameService.getTime();
        res.status(200).json({ time });
    });

    router.post("/time", async (req, res) => {
        const { time } = req.body;
        const message = await gameService.setTime(time);
        res.status(200).json({ message });
    });

    router.post("/weather", async (req, res) => {
        const { weather } = req.body;
        await gameService.setWeather(weather);
        res.status(200).json({ message: `Weather set to ${weather}` });
    });

    return router;
};
