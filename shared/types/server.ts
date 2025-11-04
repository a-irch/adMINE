export type ServerStatus = "offline" | "starting" | "online" | "stopping";

export interface ServerStatusChange {
    status : ServerStatus;
    lastChanged : Date;
}

export interface ResourcesUsage {
    date : Date;
    cpuUsage : number;
    memoryUsage : number;
}

export interface Usage {
    date : Date;
    usage : number;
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