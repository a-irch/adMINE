import { Request, Response, Router } from "express";
import { InstanceController } from "../../core/controler/instance";
import { InstanceManager } from "../../core/manager/instance";

export const createInstanceRouter = (instanceManager : InstanceManager) : Router => {
    const router = Router();
    const instanceController = new InstanceController() 

    router.post("/:id/select", async (req : Request, res : Response) => {
        try {
            const id = Number(req.params.id);
            const instance = await instanceManager.switchServer(id);
            res.status(200).json({ message: `Switched to ${instance.name}`, instance });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    })

    router.get("/", async (req : Request, res : Response) => {
        const data = await instanceController.getAllServers();
        res.status(201).json({ current : instanceManager.getCurrent(), list : data })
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