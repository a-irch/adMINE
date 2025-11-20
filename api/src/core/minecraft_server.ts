import { EventEmitter } from "events";
import { ServerProcessManager } from "./manager/server_process";
import { RconManager } from "./manager/rcon";
import type { ServerStatus, ServerStatusChange } from "@admine/shared/types/server";
import logger from "../config/logger";
import { ConfigService } from "./services/config";


export class MinecraftServer extends EventEmitter {
    private status: ServerStatus = "offline";
    private lastChange: Date = new Date();
    private memory : {init : number, max : number} = {init : 1024, max: 2048}

    constructor(
        private readonly processManager: ServerProcessManager,
        private readonly rconManager: RconManager,
        private readonly configService : ConfigService
    ) {
        super();
        this.bindProcessEvents();
    }

    private bindProcessEvents() {
        this.processManager.on("starting", () => { if (this.status !== "restarting") this.setStatus("starting"); });
        this.processManager.on("online", async () => {
            setTimeout(async () => {
                this.setStatus("online");
                try {
                    await this.rconManager.connectionWithRetry();
                } catch (e: any) {
                    logger.error("Failed to connect RCON:", e);
                }
            }, 3000);
        });
        this.processManager.on("offline", () => { if (this.status !== "restarting") this.setStatus("offline"); });
    }

    private setStatus(status: ServerStatus) {
        this.status = status;
        this.lastChange = new Date();
        this.emit("status-change", { status : this.status, lastChanged: this.lastChange.toISOString() });
        logger.info(`[emitting] status-change : ${status}`)
    }

    async start() : Promise<void> {
        if (this.status !== "offline") throw new Error("Server not offline");
        const args = `-Xmx${this.memory.max}m -Xms${this.memory.init}m`;
        try {
            this.processManager.start(args);
        } catch (error) {
            throw new Error("Error while starting server : " + error)
        }
    }

    async stop() {
        if (this.status !== "online") throw new Error("Server not online");
        this.setStatus("stopping")
        await this.rconManager.stopServer()
    }

    async restart(init_memory: number, max_memory: number) {
        if (this.status !== "online") throw new Error("Server not online");
        this.setStatus("restarting")
        await this.rconManager.stopServer();

        this.processManager.once("offline", () => {
            const args = `-Xmx${max_memory}m -Xms${init_memory}m`;
            this.processManager.start(args);
        });
    }

    async sendCommand(cmd: string) {
        return await this.rconManager.sendCommand(cmd);
    }

    public async loadInstance(path: string, rcon_password : string, init_memory : number, max_memory : number) {
        if (this.status !== "offline") {
            throw new Error("Cannot switch instance while server is running. Stop it first.");
        }

        if(this.rconManager.isConnected) {
             this.rconManager.disconnect();
        }

        logger.info(`Switching context to instance at: ${path}`);

        this.processManager.setCwd(path);
        this.configService.setServerPath(path);
        this.setMemory(init_memory, max_memory);
        this.rconManager.setRCONPassword(rcon_password);
    }

    public setMemory(init : number, max : number) {
        this.memory = {init, max};
    }

    getStatus() : ServerStatusChange {
        return { status: this.status, lastChanged: this.lastChange.toISOString() };
    }
}
