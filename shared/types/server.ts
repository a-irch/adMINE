export type ServerStatus = "offline" | "starting" | "online" | "stopping" | "restarting";

export interface ServerStatusChange {
    status : ServerStatus;
    lastChanged : string;
}

export interface ResourcesUsage {
    date : Date;
    cpuUsage : number;
    memoryUsage : number;
    storageUsage: StorageDistribution;
}

export interface Usage {
    date : Date;
    usage : number;
}

export interface CPUHistory {
    date : Date;
    cpuUsage : number;
}

export interface MemoryHistory {
    date : Date;
    memoryUsage : number;
}

export type Units = 'Bytes'| 'KB'| 'MB'| 'GB'| 'TB';

export interface BytesValue {
    value : number;
    units : Units;
}

export interface MapStorage {
    mapName : string;
    size: number,
}

export interface StorageDistribution {
  total: number
  logs: number
  libraries: number
  versions: number
  configs: number
  serverJar: number
  maps: MapStorage[]
}

export interface ResourcesHistory {
    memory : MemoryHistory[]
    cpu: CPUHistory[]
}

export interface LogEntry {
    timestamp: Date;
    line: string;
}