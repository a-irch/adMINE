import { Router, Response, Request } from "express";
import { GameService } from "../services/game_service";

export const createGameRouter = (gameService : GameService) : Router => {
    const router = Router();

    router.get("/players", async(req : Request, res : Response) => {
        try {
            const players = await gameService.getPlayers();
            res.status(200).json({players});
        } catch (error : any) {
            res.status(400).json({message : error.message});
        }
    });

    router.get("/time", async(req : Request, res : Response) => {
        try {
            const time = await gameService.getTime();
            res.status(200).json({time});
        } catch (error : any) {
            res.status(400).json({message : error.message});
        }
    });

    router.post("/time", async(req : Request, res : Response) => {
        try{
            const { time } = req.body;
            await gameService.setTime(time);

            res.status(200).json({done: true});
        } catch (error : any) {
            res.status(400).json({message : error.message});
        }
        
    });

    router.post("/weather", async (req : Request, res: Response) => {
        try {
            const { weather } = req.body;
            await gameService.setWeather(weather);

            res.status(200).json({message : `Wheater set to ${weather}`});
        } catch (error : any) {
            res.status(400).json({message : error.message})
        }
    })

    return router;
}