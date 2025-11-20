import { Server } from "socket.io";
import { MinecraftServer } from "../core/minecraft_server";
import { GameService } from "../core/services/game";
import { ServerMonitor } from "../core/services/monitor";
import logger from "../config/logger";
import { ServerStatusChange } from "@admine/shared/types/server";
import { ConsoleService } from "../core/services/console";
import { start } from "repl";
import { InstallerService } from "../core/services/installer";

export class WebSocketManager {

    constructor(
        private readonly io: Server,
        private readonly mcServer: MinecraftServer,
        private readonly monitor: ServerMonitor,
        private readonly consoleService: ConsoleService,
        private readonly gameService: GameService,
        private readonly installerService : InstallerService
    ) {
        this.setupListeners();
    }

    private setupListeners() {
        this.io.on("connection", async (socket) => {
            const user = (socket as any).user;
            logger.info(`User ${user.username} connected via WebSocket`);

            socket.emit("server:status", this.mcServer.getStatus());
            socket.emit("console:history", this.consoleService.getRecentLogs());
            socket.emit("monitoring:history", this.monitor.getHistory())
            socket.emit("monitoring:storage", this.monitor.getStorageUsage())

            if (this.mcServer.getStatus().status === "online") {
                const list = await this.gameService.getPlayers();
                socket.emit("game:players", list);
            } else {
                socket.emit("game:players", { online: 0, max: 0, list: [] });
            }
            
            socket.on("server:send_command", async (cmd: string) => {
                await this.mcServer.sendCommand(cmd);
            });

            socket.on("disconnect", () => {
                logger.info(`User ${user.username} disconnected from WebSocket`);
            });
            
            this.monitor.start()
        });

        this.consoleService.on("console:log", (line: string) => {
            this.io.emit("console:log", line);
        });

        this.consoleService.on("game:players", async () => {
            const list = await this.gameService.getPlayers();
            this.io.emit("game:players", list);
        });

        this.mcServer.on("status-change", (status : ServerStatusChange) => {
            this.io.emit("server:status", status);
        });

        this.monitor.on("monitoring", (metrics) => {
            this.io.emit("monitoring:metrics", metrics);
        });

        this.installerService.on("installation:status", (payload) => {
            this.io.emit("installation:status", payload);
        })
    }
}
