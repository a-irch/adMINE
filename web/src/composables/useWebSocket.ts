import { onMounted, onUnmounted, ref, type Ref } from "vue";
import { config } from "../../project_config";
import { io, Socket } from "socket.io-client";
import type { ServerStatus, ServerStatusChange, ResourcesUsage, StorageDistribution, ResourcesHistory, MemoryHistory, CPUHistory} from '@admine/shared/types/server' 
import { type PlayerList } from "@admine/shared/types/game";
import { connectSocket, getSocket } from "@/services/socket/socketService";
import { refreshToken } from "@/services/api/httpClient";
import { useAuth } from "./useAuth";

const { logout } = useAuth();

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
    installationStatus : Ref<{id: number, status: string} | null>;
    sendCommand: (command: string) => void
} => {
    const serverStatus = ref<ServerStatus>('offline');
    const statusChange = ref<string>(new Date().toISOString());
    const connected = ref<boolean>(false);
    const memoryUsage = ref<MemoryHistory[]>([]);
    const cpuUsage = ref<CPUHistory[]>([]);
    const storageDistribution = ref<StorageDistribution>();
    const consoleLogs = ref<string[]>([]);
    const playerList = ref<PlayerList>({online: 0, max: 0, list: []});
    const installationStatus = ref<{id: number, status: string} | null>(null);
    const gameTime = ref<number>(0);

    const socket : Socket = getSocket();
    
    onMounted(() => {
        connectSocket();

        socket.on('connect', () => { connected.value = true })

        socket.on('server:status', (status: ServerStatusChange) => {
            serverStatus.value = status.status;
            statusChange.value = status.lastChanged;
        })

        socket.on('console:history', (lines: string[]) => {
            consoleLogs.value.push(...lines);
        });

        socket.on('console:log', (line: string) => {
            cleanOld();
            consoleLogs.value.push(line);
        });

        socket.on('monitoring:metrics', (usage : ResourcesUsage) => {
            cleanOld();
            memoryUsage.value.push({ date: usage.date, memoryUsage: usage.memoryUsage});
            cpuUsage.value.push({ date: usage.date, cpuUsage: usage.cpuUsage});
            storageDistribution.value = usage.storageUsage;
        })

        socket.on('monitoring:history', (history : ResourcesHistory) => {
            memoryUsage.value = (history.memory);
            cpuUsage.value = (history.cpu);
        })
        socket.on('monitoring:storage', (storage : StorageDistribution) => {
            storageDistribution.value = storage;
        })

        socket.on('game:players', (list : PlayerList) => {
            playerList.value = list;
        })
        
        socket.on('installation:status', (payload: {id: number, status: string}) => {
            installationStatus.value = payload;
        })

        socket.on('game:time', (time: number) => {
            gameTime.value = time;
        })

        socket.on('error', (error : string) => {
            consoleLogs.value.push(`[adMINE ERROR] ${error}`);
        })  

        socket.on('disconnect', () => {
            connected.value = false;
        })
    })

    socket.on("connect_error", async (err) => {
        if (err.message === "Invalid token") {
            const newToken = await refreshToken();

            if (!newToken) {
            logout();
            return;
            }

            socket.auth = { token: newToken };
            socket.connect();
        }
    });

    onUnmounted(() => {
        if (socket) {
            socket.disconnect();
        }
    });

    const sendCommand = (command: string) => {
        if (socket && command.trim()) {
            /* consoleLogs.value.push(`[adMINE INFO] Executed : ${command}`) */
            socket.emit('server:send_command', command);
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
        installationStatus,
        sendCommand,
    };

}