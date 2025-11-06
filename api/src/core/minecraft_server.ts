import { EventEmitter } from "events";
import { ServerProcessManager } from "./manager/server_process";
import { RconManager } from "./manager/rcon";
import type { ServerStatus, ServerStatusChange } from "@admine/shared/types/server";
import logger from "../config/logger";


export class MinecraftServer extends EventEmitter {
    private status: ServerStatus = "offline";
    private lastChange: Date = new Date();

    constructor(
        private readonly processManager: ServerProcessManager,
        private readonly rconManager: RconManager
    ) {
        super();
        this.bindProcessEvents();
    }

    private bindProcessEvents() {
        this.processManager.on("starting", () => this.setStatus("starting"));
        this.processManager.on("online", async () => {
            this.setStatus("online");
            try {
                await this.rconManager.connectionWithRetry();
            } catch (e: any) {
                logger.error("Failed to connect RCON:", e);
            }
        });
        this.processManager.on("offline", () => this.setStatus("offline"));
    }

    private setStatus(status: ServerStatus) {
        this.status = status;
        this.lastChange = new Date();
        this.emit("status-change", { status : this.status, lastChanged: this.lastChange.toISOString() });
        logger.info(`[emitting] status-change : ${status}`)
    }

    async start(init_memory: number, max_memory: number) : Promise<void> {
        if (this.status !== "offline") throw new Error("Server not offline");
        const args = `-Xmx${max_memory}m -Xms${init_memory}m`;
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

    async sendCommand(cmd: string) {
        return await this.rconManager.sendCommand(cmd);
    }


    getStatus() : ServerStatusChange {
        return { status: this.status, lastChanged: this.lastChange.toISOString() };
    }
}
