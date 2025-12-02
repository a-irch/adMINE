import path from "path";
import config from "../../config/config";
import * as fs from 'fs'
import logger from "../../config/logger";
import { db } from "../../db";
import { servers } from "../../db/schema";
import { generatePassword } from "../../util/password";
import { eq } from "drizzle-orm";
import { ConfigService } from "../services/config";
import { ADMINE, RCON } from "../../config/constants";

export class InstanceController {
    private serversFolder : string;

    constructor() {
        this.serversFolder = path.join(config.adMINE_root, ADMINE.SERVERS_FOLDER);
    }

    public async getAllServers() {
        return await db.select({
            id : servers.id, 
            name : servers.name, 
            version : servers.version,
            status : servers.status
        }).from(servers).all();
    }

    public async getServerById(id : number) {
        return await db.select({
            id : servers.id, 
            name : servers.name, 
            version : servers.version,
            status : servers.status, 
            initRam : servers.initRam,
            maxRam : servers.maxRam,
        }).from(servers).where(eq(servers.id, id)).get();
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
    }
    
    public async acceptEULA(id : number) {
        const server = await db.select().from(servers).where(eq(servers.id, id)).get();
        if (!server) throw new Error("Server not found");

        if (server.status !== "NEEDS_EULA") { 
            throw new Error("Server is not waiting for EULA");
        }

        const instancePath = path.join(this.serversFolder, server.folder);
        const eulaPath = path.join(instancePath, "eula.txt");
        
        fs.writeFileSync(eulaPath, "eula=true\n");

        const configService = new ConfigService(instancePath);
        const props = configService.getParsedProperties() || {};

        props['enable-rcon'] = true;
        props['rcon.port'] = RCON.PORT;
        props['rcon.password'] = server.passwordRCON;
        props['motd'] = `${server.name} - Hosted by adMINE`;
        props['level-name'] = `${ADMINE.MAP_FOLDER}/${ADMINE.DEFAULT_WORLD_NAME}`;

        configService.writeProperties(props);

        await db.update(servers).set({status: "READY"}).where(eq(servers.id, id)).run();
        
        return { message: "EULA accepted and configuration applied." };
    }

    /*** Update servers : ***/
}