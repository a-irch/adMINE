import { onMounted, onUnmounted, ref, type Ref } from "vue";
import { config } from "../../project_config";
import { io, Socket } from "socket.io-client";
import type { ServerStatus, ServerStatusChange, ResourcesUsage, StorageDistribution, ResourcesHistory, MemoryHistory, CPUHistory} from '@admine/shared/types/server' 
import { type PlayerList } from "@admine/shared/types/game";

const API_URL = config.API_URL;

export const useWebSocket = () : {
    serverStatus : Ref<ServerStatus>, 
    statusChange: Ref<string>,
    connected: Ref<boolean>, 
    consoleLogs: Ref<string[]>, 
    memoryUsage: Ref<MemoryHistory[]>;
    cpuUsage: Ref<CPUHistory[]>;
    storageDistribution : Ref<StorageDistribution|undefined>;
    playerList: Ref<PlayerList>;
    gameTime: Ref<number>;
    sendCommand: (command: string) => void
} => {
    const serverStatus = ref<ServerStatus>('offline');
    const statusChange = ref<string>(new Date().toISOString());
    const connected = ref<boolean>(false);
    const socket = ref<Socket>();
    const memoryUsage = ref<MemoryHistory[]>([]);
    const cpuUsage = ref<CPUHistory[]>([]);
    const storageDistribution = ref<StorageDistribution>();
    const consoleLogs = ref<string[]>([]);
    const playerList = ref<PlayerList>({online: 0, max: 0, list: []});
    const gameTime = ref<number>(0);
    
    
    onMounted(() => {
        socket.value = io(API_URL);

        socket.value.on('connect', () => {
            connected.value = true;
            consoleLogs.value.push("[adMINE INFO] Connected to Minecraft server console !");
        })

        socket.value.on('server:status', (status: ServerStatusChange) => {
            serverStatus.value = status.status;
            statusChange.value = status.lastChanged;
        })

        socket.value.on('console:history', (lines: string[]) => {
            consoleLogs.value.push(...lines);
        });

        socket.value.on('console:log', (line: string) => {
            cleanOld();
            consoleLogs.value.push(line);
        });

        socket.value.on('monitoring:metrics', (usage : ResourcesUsage) => {
            cleanOld();
            memoryUsage.value.push({ date: usage.date, memoryUsage: usage.memoryUsage});
            cpuUsage.value.push({ date: usage.date, cpuUsage: usage.cpuUsage});
            storageDistribution.value = usage.storageUsage;
        })

        socket.value.on('monitoring:history', (history : ResourcesHistory) => {
            memoryUsage.value = (history.memory);
            cpuUsage.value = (history.cpu);
        })
        socket.value.on('monitoring:storage', (storage : StorageDistribution) => {
            storageDistribution.value = storage;
        })

        socket.value.on('game:players', (list : PlayerList) => {
            playerList.value = list;
        })

        socket.value.on('game:time', (time: number) => {
            gameTime.value = time;
        })

        socket.value.on('error', (error : string) => {
            consoleLogs.value.push(`[adMINE ERROR] ${error}`);
        })  

        socket.value.on('disconnect', () => {
            connected.value = false;
            consoleLogs.value.push("[adMINE INFO] Disconnected from Minecraft server console.");
        })
    })
    onUnmounted(() => {
        if (socket.value) {
            socket.value.disconnect();
        }
    });

    const sendCommand = (command: string) => {
        if (socket.value && command.trim()) {
            consoleLogs.value.push(`[adMINE INFO] Executed : ${command}`)
            socket.value.emit('server:send_command', command);
        }
    };
    
    const cleanOld = () => {
        const maxLogs = 1000;
        const maxRessource = 360000;
        if (consoleLogs.value.length > maxLogs) {
            consoleLogs.value.splice(0, consoleLogs.value.length - maxLogs);
        }
        if (memoryUsage.value.length > maxRessource) {
            memoryUsage.value.splice(0, memoryUsage.value.length - maxRessource);
            cpuUsage.value.splice(0, cpuUsage.value.length - maxRessource);
        }
    }

    return {
        serverStatus,
        statusChange,
        connected,
        consoleLogs,
        memoryUsage,
        cpuUsage,
        storageDistribution,
        playerList,
        gameTime,
        sendCommand,
    };

}