import pidusage from 'pidusage';

import { ServerProcessManager } from './server_process_manager';
import { ResourcesUsage, ServerStatus } from '@admine/shared/types/server';
import { RconManager } from './rcon_manager';
import { GameService } from './game_service';

import { getFolderSize } from '../util/file_sys';
import path from 'path';
import EventEmitter from 'events';
import logger from '../config/logger';

export class MinecraftServer extends EventEmitter {
    private status: ServerStatus = "offline";

    constructor(
        private readonly processManager: ServerProcessManager,
        private readonly rconManager: RconManager,
        private readonly gameService: GameService,
        private readonly serverPath: string,
        private readonly jarFile: string,
    ) {
        super();
        this.setupEventListeners();
    }

    private setupEventListeners(): void {
        this.processManager.on('starting', () => {
            this.status = 'starting';
            this.emit('status-change', this.status);
        });
        this.processManager.on('online', () => {
            this.status = 'online';
            this.emit('status-change', this.status);
            this.rconManager.connect().catch(err => logger.error("RCON auto-connect failed:", err));
        });
        this.processManager.on('stopping', () => {
            this.status = 'stopping';
            this.emit('status-change', this.status); 
            this.rconManager.disconnect();
        });
        this.processManager.on('offline', () => {
            this.status = 'offline';
            this.emit('status-change', this.status); 
        });
        this.processManager.on('error', (err) => logger.error("Server Process Error:", err));
    }

    public async start(initial_memory : number, maximum_memory : number): Promise<void> {
        if (this.status !== 'offline') throw new Error("Server is not offline.");
        const memory : string = `-Xmx${maximum_memory}m -Xms${initial_memory}m` 
        this.processManager.start(this.serverPath, this.jarFile, memory);
    }

    public async stop(): Promise<void> {
        if (this.status !== 'online') throw new Error("Server is not online.");
        if(this.rconManager.isConnected) {
            await this.rconManager.sendCommand("stop");
        } else {
            this.processManager.stop();
        }

        setTimeout(() => {
            if(this.processManager.isRunning()) {
                this.processManager.kill();
            }
        }, 15000);
    }

    public async sendCommand(command: string): Promise<string> {
        return await this.rconManager.sendCommand(command);
    }

    public getStatus = (): ServerStatus => this.status;

    public getLastStart = () : Date | null => this.processManager.getLastStart();
    public getLastStop = () : Date | null => this.processManager.getLastStop();

    public async getResources() : Promise<ResourcesUsage | null> {
        if (this.status !== "online") {
            throw new Error("Cannot get resources usage for a stopped server.")
        }

        const pid = this.processManager.getPID();

        if (!pid) {
            return null;
        }

        try {
            const stats = await pidusage(pid);

            return {
                date : new Date(),
                cpuUsage: parseFloat(stats.cpu.toFixed(2)), // percent
                memoryUsage: stats.memory, // Bytes
            };
        } catch (error) {
            console.error(`Could not get stats for PID ${pid}:`, error);
            return null;
        }
    }

    public async getMapSize(): Promise<number> {
        try {
            const mapSize = await getFolderSize(path.join(this.serverPath, "world"));
            return mapSize; //bytes
        } catch (error) {
            throw new Error("Something went wrong while computing map size")
        }
    }

    public getGameService() : GameService {
        return this.gameService;
    }
}