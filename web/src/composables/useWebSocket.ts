import { onMounted, onUnmounted, ref, type Ref } from "vue";
import { config } from "../../project_config";
import { io, Socket } from "socket.io-client";
import type { ServerStatus, ServerStatusChange, ResourcesUsage, Usage, StorageDistribution} from '@admine/shared/types/server' 
import { type PlayerList } from "@admine/shared/types/game";

const API_URL = config.API_URL;

export const useWebSocket = () : {
    serverStatus : Ref<ServerStatus>, 
    statusChange: Ref<Date>,
    connected: Ref<boolean>, 
    consoleLogs: Ref<string[]>, 
    memoryUsage: Ref<Usage[]>;
    cpuUsage: Ref<Usage[]>;
    storageDistribution : Ref<StorageDistribution|undefined>;
    playerList: Ref<PlayerList>;
    gameTime: Ref<number>;
    sendCommand: (command: string) => void
} => {
    const serverStatus = ref<ServerStatus>('offline');
    const statusChange = ref<Date>(new Date());
    const connected = ref<boolean>(false);
    const socket = ref<Socket>();
    const memoryUsage = ref<Usage[]>([]);
    const cpuUsage = ref<Usage[]>([]);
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

        socket.value.on('server:console_log', (newLine: string) => {
            consoleLogs.value.push(...newLine.trim().split("\n"));
        });

        socket.value.on('server:resources', (usage : ResourcesUsage) => {
            memoryUsage.value.push({ date: usage.date, usage : usage.memoryUsage});
            cpuUsage.value.push({ date: usage.date, usage : usage.cpuUsage});
        })
        socket.value.on('server:storage', (storage : StorageDistribution) => {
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