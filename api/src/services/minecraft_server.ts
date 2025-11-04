import { ServerProcessManager } from './server_process_manager';
import { ResourcesUsage, ServerStatus } from '@admine/shared/types/server';
import { readdirSync, statSync } from 'fs'
import { RconManager } from './rcon_manager';
import { GameService } from './game_service';

import { getFolderSize } from '../util/file_sys';
import path from 'path';
import EventEmitter from 'events';
import logger from '../config/logger';
import pidusage from 'pidusage';

import type { StorageDistribution } from '@admine/shared/types/server';

export class MinecraftServer extends EventEmitter {
    private status: ServerStatus = "offline";
    private statusChange : Date = new Date();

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
            this.emit('status-change', { status: this.status, lastChanged: this.statusChange });
        });
        this.processManager.on('online', () => {
            this.status = 'online';
            this.statusChange = new Date();
            this.emit('status-change', { status: this.status, lastChanged: this.statusChange });
            this.rconManager.connect().catch(err => logger.error("RCON auto-connect failed:", err));
        });
        this.processManager.on('stopping', () => {
            this.status = 'stopping';
            this.emit('status-change', { status: this.status, lastChanged: this.statusChange });  
            this.rconManager.disconnect();
        });
        this.processManager.on('offline', () => {
            this.status = 'offline';
            this.statusChange = new Date();
            this.emit('status-change', { status: this.status, lastChanged: this.statusChange });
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

    public getStorageUsage(): StorageDistribution {
    const data: StorageDistribution = {
      total: 0,
      logs: 0,
      libraries: 0,
      versions: 0,
      configs: 0,
      serverJar: 0,
      maps: [],
    }

    const files = readdirSync(this.serverPath)
    for (const file of files) {
      const filePath = path.join(this.serverPath, file)
      const stat = statSync(filePath)

      if (stat.isDirectory()) {
        switch (file) {
          case 'maps': {
            const maps = readdirSync(filePath)
            for (const mapName of maps) {
              const mapPath = path.join(filePath, mapName)
              if (statSync(mapPath).isDirectory()) {
                const size = getFolderSize(mapPath)
                data.maps.push({mapName , size})
                data.total += size
              }
            }
            break
          }

          case 'logs':
          case 'libraries':
          case 'versions': {
            const size = getFolderSize(filePath)
            data[file] += size
            data.total += size
            break
          }
        }
      } else if (file === 'server.jar') {
        data.serverJar += stat.size
        data.total += stat.size
      } else if (
        file.endsWith('.json') ||
        file.endsWith('.properties') ||
        file.endsWith('.txt')
      ) {
        data.configs += stat.size
        data.total += stat.size
      }
    }

    return data
  }

    public getGameService() : GameService {
        return this.gameService;
    }

    public getStatusChange() : Date {
      return this.statusChange;
    }
}