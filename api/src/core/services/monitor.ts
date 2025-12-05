import { EventEmitter } from "stream";
import { ServerProcessManager } from "../manager/server_process";
import { ADMINE, MONITORING, POLLING_TIME } from "../../config/constants";
import { CPUHistory, MemoryHistory, ResourcesHistory, StorageDistribution } from "@admine/shared/types/server";
import pidusage from "pidusage";
import config from "../../config/config";
import { getFolderSize } from "../../util/file_sys";
import { cp, readdirSync, statSync } from "fs";
import path from "path";
import logger from "../../config/logger";
import os from "os";

const CPU_COUNT = os.cpus().length;

export class ServerMonitor extends EventEmitter {
    private interval: NodeJS.Timeout | null = null;
    private memoryHistory: MemoryHistory[] = [];
    private cpuHistory: CPUHistory[] = [];
    private currentServerPath: string = "";

    constructor(private readonly serverProcess : ServerProcessManager) {
        super();

    }

    start() {
        if (this.interval) return;
        this.interval = setInterval(() => this.poll(), POLLING_TIME);
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    getHistory(): ResourcesHistory {
        return {
            memory : this.memoryHistory,
            cpu : this.cpuHistory
        }
    }

    private async poll() {
        try {
            const pid = this.serverProcess.getPID();
            const date = new Date();

            let cpu = 0;
            let ram = 0;

            if (pid !== undefined) {
                const stats = await pidusage(pid);
                cpu = parseFloat((stats.cpu / CPU_COUNT).toFixed(2)); // percent
                ram = stats.memory; //bytes
            };

            this.emit("monitoring", {
                date: new Date,
                cpuUsage: cpu,
                memoryUsage: ram,
                storageUsage : this.getStorageUsage()
            })
            
            this.addToHistory(date, cpu, ram);
        } catch ( error ) {
            logger.error("Error while monitoring server : " + error)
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

        if (!this.currentServerPath) {
            return data; 
        }
    
        const files = readdirSync(this.currentServerPath)
        for (const file of files) {
          const filePath = path.join(this.currentServerPath, file)
          const stat = statSync(filePath)
    
          if (stat.isDirectory()) {
            switch (file) {
              case ADMINE.MAP_FOLDER: {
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

      private addToHistory(date: Date, cpuHistory: number, ramUsage: number) {
        this.memoryHistory.push({date, memoryUsage: ramUsage});
        this.cpuHistory.push({date, cpuUsage: cpuHistory});

        const cutoff = Date.now() - MONITORING.MAX_DURATION_MS;
        this.cpuHistory = this.cpuHistory.filter((e) => e.date.getTime() > cutoff);
        this.memoryHistory = this.memoryHistory.filter((e) => e.date.getTime() > cutoff);
      }

      public setServerPath(path: string) {
        this.currentServerPath = path;
    }
}