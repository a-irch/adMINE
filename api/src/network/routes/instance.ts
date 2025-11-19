import { Request, Response, Router } from "express";
import { InstanceController } from "../../core/controler/instance";

export const createInstanceRouter = () : Router => {
    const router = Router();
    const instanceController = new InstanceController() 

    router.get("/", async (req : Request, res : Response) => {
        const data = await instanceController.getAllServers();
        res.status(201).json(data)
    })

    router.post("/", async (req: Request, res: Response) => {
        const {
            name,
            folder, 
            version,
            initRam,
            maxRam
        } = req.body;

        if (!name || !folder || !version || !initRam || !maxRam) {
            res.status(400).json({message : "Missing fields"})
        }

        const newInstance = await instanceController.createServer(
            name,
            folder, 
            version,
            initRam,
            maxRam
        );
        res.status(201).json(newInstance);
    })

    router.delete("/", async (req: Request, res: Response) => {
        const { id, cleanFolder } = req.body;
        if (!id) {
            res.status(400).json({message : "Missing field 'id'"})
        }
        await instanceController.deleteInstance(id, cleanFolder);
        res.status(200).json({message : "Server successfully deleted"});
    })

    return router;
}