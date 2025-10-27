export type ServerStatus = "offline" | "starting" | "online" | "stopping";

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