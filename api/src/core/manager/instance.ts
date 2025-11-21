import { eq } from "drizzle-orm";
import { db } from "../../db";
import { servers } from "../../db/schema";
import { MinecraftServer } from "../minecraft_server";
import path from "path";
import config from "../../config/config";
import logger from "../../config/logger";

export class InstanceManager {
    private currentServer : number | null = null;
    
    constructor(private readonly mcServer : MinecraftServer){}

    public async switchServer (id : number) {
        const server = db.select().from(servers).where(eq(servers.id, id)).get();

        if (!server) throw new Error("This server doesn't exists !");

        const serverPath = path.join(config.admine.homeFolder, config.admine.serversFolder, server.folder);

        try  { 
            await this.mcServer.loadInstance(serverPath, server.passwordRCON, server.initRam, server.maxRam)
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