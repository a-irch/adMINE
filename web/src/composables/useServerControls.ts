import { serverAPI } from "@/services/api/serverAPI";

export const useServerControls = (add: (toast: Partial<Toast>) => Toast) : {
    startServer : () => Promise<void>;
    restartServer : () => Promise<void>;
    stopServer : () => Promise<void>;
} => {

    const startServer = async () => {
        try { 
            serverAPI.start();
            add({
                    title: 'Minecraft Server starting...',
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while starting server',
                    description: 'An error happend while minecraft server while starting...',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }
    
    const restartServer = async () => {
        try { 
            serverAPI.restart();
            add({
                    title: 'Minecraft Server restarting...',
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while restarting server',
                    description: 'An error happend while minecraft server while restarting...',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const stopServer = async () => {
        try { 
            serverAPI.stop()
            add({
                    title: 'Minecraft Server stopping...',
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while stopping server',
                    description: 'An error happend while trying to stop minecraft server...',
                    icon: 'i-lucide-circle-x',
                    color: "error"
            })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    return {
        startServer,
        stopServer,
        restartServer
    }
}