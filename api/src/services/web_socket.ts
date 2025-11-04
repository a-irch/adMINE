import { Server as SocketIOServer, Socket } from "socket.io";
import { MinecraftServer } from "./minecraft_server";
import { ServerProcessManager } from "./server_process_manager";
import { ResourcesUsage, StorageDistribution } from "@admine/shared/types/server";
import { GameTime, PlayerList } from "@admine/shared/types/game";
import logger from "../config/logger";

const POLLING_INTERVAL = 5000;

export class WebSocketManager {
    private pollingInterval: NodeJS.Timeout | null = null;

    constructor(
        private readonly io: SocketIOServer,
        private readonly mcServer: MinecraftServer,
        private readonly processManager: ServerProcessManager
    ) {
        this.setupEventListeners();
        this.handleConnections();
    }

    private handleConnections(): void {
        this.io.on('connection', (socket: Socket) => {
            logger.info(`New client connected: ${socket.id}`);

            this.sendInitialData(socket);

            if (!this.pollingInterval) {
                this.startPolling();
            }

            socket.on('disconnect', () => {
                logger.info(`Client disconnected: ${socket.id}`);
                if (this.io.engine.clientsCount === 0 && this.pollingInterval) {
                    this.stopPolling();
                }
            });

            socket.on('server:send_command', async (command: string) => {
                try {
                    logger.info(`${socket.id} : send command - ${command}`)
                    await this.mcServer.sendCommand(command);
                } catch (error) {
                    socket.emit('server:error', (error as Error).message);
                }
            });
        });
    }

    private setupEventListeners(): void {
        this.processManager.on('console-output', (log: string) => {
            this.io.emit('server:console_log', log);
        });

        this.mcServer.on('status-change', (status: string) => {
            this.io.emit('server:status', status);
        });

        this.processManager.on('player-change', async () => { 
            try {
                logger.info("Player list changed")
                const players = await this.mcServer.getGameService().getPlayers(); 

                logger.info("Player list changed")
                this.io.emit('game:players', players); 
            } catch (error) {
                logger.error("Failed to refresh players on 'player-change' event");
            }
        });
    }

    private startPolling(): void {
        logger.info("Starting real-time stats polling.");
        this.pollingInterval = setInterval(async () => {
            if (this.mcServer.getStatus() === 'online') {
                try {
                    const [resources, storage, time, players] = await Promise.all([
                        this.mcServer.getResources(),
                        this.mcServer.getStorageUsage(),
                        this.mcServer.getGameService().getTime(),
                        this.mcServer.getGameService().getPlayers(),
                    ]);

                    this.io.emit('server:resources', resources as ResourcesUsage);
                    this.io.emit('server:storage', storage as StorageDistribution)
                    this.io.emit('game:time', time as number);
                    this.io.emit('game:players', players as PlayerList);

                } catch (error) {
                    console.error("Error during polling:", error);
                }
            }
        }, POLLING_INTERVAL);
    }
    
    private stopPolling(): void {
        logger.info("Stopping real-time stats polling.");
        if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
            this.pollingInterval = null;
        }
    }

    private async sendInitialData(socket: Socket): Promise<void> {
        socket.emit('server:status', {
            "status" : this.mcServer.getStatus(),
            "lastChanged" : this.mcServer.getStatusChange()
        });
    }
}