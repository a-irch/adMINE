import { eq } from "drizzle-orm";
import { db } from "../../db";
import { servers } from "../../db/schema";
import { MinecraftServer } from "../minecraft_server";
import path from "path";
import config from "../../config/config";
import logger from "../../config/logger";
import { PlayerService } from "../services/player";
import { ServerMonitor } from "../services/monitor";
import { ADMINE } from "../../config/constants";

export class InstanceManager {
    private currentServer : number | null = null;
    
    constructor(
        private readonly mcServer : MinecraftServer,
        private readonly playerService : PlayerService,
        private readonly serverMonitor : ServerMonitor
    ){}

    public async switchServer (id : number) {
        const server = db.select().from(servers).where(eq(servers.id, id)).get();

        if (!server) throw new Error("This server doesn't exists !");

        const serverPath = path.join(config.adMINE_root, ADMINE.SERVERS_FOLDER, server.folder);

        try  { 
            await this.mcServer.loadInstance(serverPath, server.passwordRCON, server.initRam, server.maxRam)
            this.playerService.setServerPath(serverPath);
            this.serverMonitor.setServerPath(serverPath);
            this.currentServer = server.id;
            logger.info(`Context switched to instance ${server.name} (id : ${server.id})`)
            return server;
        } catch (e : any) {
            logger.error("Failed to switch instance", e.message);
            throw e;
        }
    }

    public deselectAll() {
        this.currentServer = null
    }

    public getCurrent() : null | number {
        return this.currentServer;
    }
}