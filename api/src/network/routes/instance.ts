import { Request, Response, Router } from "express";
import { InstanceController } from "../../core/controler/instance";
import { InstanceManager } from "../../core/manager/instance";
import { MojangService } from "../../core/services/mojang";
import { requireRole } from "../middleware/role";
import { ROLES } from "@admine/shared/types/user";
import { InstallerService } from "../../core/services/installer";
import path from "path";
import config from "../../config/config";
import { ADMINE } from "../../config/constants";

export const createInstanceRouter = (
    instanceManager : InstanceManager,
    installerService: InstallerService
) : Router => {
    const router = Router();
    const instanceController = new InstanceController() 
    const mojangService = new MojangService()

    router.get("/current", async (req : Request, res : Response) => {
        try {
            const id = instanceManager.getCurrent();
            if (id === null) {
                res.status(201).json(null)
            } else {
                const data = await instanceController.getServerById(id);
                res.status(201).json(data)
            }
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    })

    router.post("/:id/select", requireRole(ROLES.ADMIN), async (req : Request, res : Response) => {
        try {
            const id = Number(req.params.id);
            const instance = await instanceManager.switchServer(id);
            res.status(200).json({ message: `Switched to ${instance.name}`, instance });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    })

    router.post("/:id/eula", requireRole(ROLES.ADMIN), async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            await instanceController.acceptEULA(id);
            res.status(200).json({ message: "EULA accepted, server is ready." });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    });

    router.get("/versions", async (req : Request, res : Response) => {
        const data = await mojangService.getVersions();
        res.status(200).json(data)
    });

    router.get("/", requireRole(ROLES.ADMIN), async (req : Request, res : Response) => {
        const data = await instanceController.getAllServers();
        res.status(201).json({ current : instanceManager.getCurrent(), list : data })
    })

    router.get("/:id/details", requireRole(ROLES.ADMIN), async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const data = await instanceController.getServerById(id);
            res.status(201).json(data)
        } catch (error : any) {
            res.status(400).json({message : "Enable to find this server"})
        }
    });

    router.post("/", requireRole(ROLES.ADMIN), async (req: Request, res: Response) => {
        const {
            name,
            folder, 
            version,
            url,
            releaseTime,
            initRam,
            maxRam
        } = req.body;

        if (!name || !folder || !version || !url || !initRam || !releaseTime || !maxRam) {
            return res.status(400).json({message : "Missing fields"})
        }

        const newInstance = await instanceController.createServer(
            name,
            folder, 
            version,
            initRam,
            maxRam
        );

        const downloadUrl = await mojangService.getServerJarUrl(url);
        const jarDestination = path.join(config.adMINE_root, ADMINE.SERVERS_FOLDER, folder) 

        installerService.installInstance(Number(newInstance?.lastInsertRowid), jarDestination, downloadUrl);

        res.status(201).json({message : "Installing new instance !", id : newInstance?.lastInsertRowid});        
    })

    router.delete("/", requireRole(ROLES.ADMIN), async (req: Request, res: Response) => {
        const { id, cleanFolder } = req.body;
        if (!id) {
            res.status(400).json({message : "Missing field 'id'"})
        }
        await instanceController.deleteInstance(id, cleanFolder);
        if(instanceManager.getCurrent() == id) {
             await instanceManager.deselectAll()
        }
        res.status(200).json({message : "Server successfully deleted"});
    })

    return router;
}