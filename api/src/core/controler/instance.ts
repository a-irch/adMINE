import path from "path";
import config from "../../config/config";
import * as fs from 'fs'
import logger from "../../config/logger";
import { db } from "../../db";
import { servers } from "../../db/schema";
import { generatePassword } from "../../util/password";
import { eq } from "drizzle-orm";

export class InstanceController {
    private serversFolder : string;

    constructor() {
        this.serversFolder = path.join(config.admine.homeFolder, config.admine.serversFolder);
    }

    public async getAllServers() {
        return await db.select().from(servers).all();
    }

    public createServer = (
        name : string,
        folder : string, 
        version : string,
        initRam : number,
        maxRam : number, 
    ) => {
        const newServerPath = path.join(this.serversFolder, folder);
        
        try {
            fs.mkdirSync(newServerPath);
            logger.info(`Created new server folder : ${newServerPath}`);

            const RCON_PASSWORD = generatePassword(24);

            const result = db.insert(servers).values({
                name, folder, version, initRam, maxRam, passwordRCON : RCON_PASSWORD
            }).run();

            return result;
        } catch (error : any) {
            logger.error("Failed to create instance", error);
            if (fs.existsSync(newServerPath)) {
                fs.rmdirSync(newServerPath);
            }
        }
    }

    public async deleteInstance(id: number, cleanFolder?: boolean) {
        const server = await db.select().from(servers).where(eq(servers.id, id)).get();
        
        if (!server) throw new Error("Instance not found");

        await db.delete(servers).where(eq(servers.id, id)).run();

        if (cleanFolder) {
            const instancePath = path.join(this.serversFolder, server.folder);
            if (fs.existsSync(instancePath)) {
                fs.rmSync(instancePath, { recursive: true, force: true });
                logger.info(`Deleted instance folder: ${instancePath}`);
            }
        }

        /*** Update servers : ***/
    }
}