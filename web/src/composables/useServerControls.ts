import { config } from "../../project_config"

const API_URL = config.API_URL;

export const useServerControls = (add: (toast: Partial<Toast>) => Toast) : {
    startServer : (init_memory : number, max_memory : number) => Promise<void>;
    restartServer : (init_memory : number, max_memory : number) => Promise<void>;
    stopServer : () => Promise<void>;
    setWeather : (newWeather: string) => Promise<void>;
    setTime : (newTime: string) => Promise<void>
} => {

    const startServer = async (init_memory : number = 1024, max_memory : number = 2048) => {
        try { 
            const response = await fetch(
                config.API_URL + "/server/start",
                {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(
                        {
                            "init_memory": init_memory,
                            "max_memory": max_memory
                        }
                    )
                })

            if (!response.ok) { 
                add({
                    title: 'Error while starting server',
                    description: 'An error happend while minecraft server while starting...',
                    icon: 'i-lucide-circle-x',
                    color: "error"
            ,   })
                throw new Error("Error while fetching server properties !")
            }
            add({
                    title: 'Minecraft Server starting...',
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            throw new Error("Error while fetching server properties : " + error);
        }
    }
    
    const restartServer = async (init_memory : number = 1024, max_memory : number = 2048) => {
        try { 
            const response = await fetch(
                config.API_URL + "/server/restart",
                {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(
                        {
                            "init_memory": init_memory,
                            "max_memory": max_memory
                        }
                    )
                })

            if (!response.ok) { 
                add({
                    title: 'Error while restarting server',
                    description: 'An error happend while minecraft server while restarting...',
                    icon: 'i-lucide-circle-x',
                    color: "error"
            ,   })
                throw new Error("Error while fetching server properties !")
            }
            add({
                    title: 'Minecraft Server restarting...',
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const stopServer = async () => {
        try { 
            const response = await fetch(
                config.API_URL + "/server/stop",
                {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    }
                })

            if (!response.ok) { 
                add({
                    title: 'Error while stopping server',
                    description: 'An error happend while trying to stop minecraft server...',
                    icon: 'i-lucide-circle-x',
                    color: "error"
            ,   })
                throw new Error("Error while fetching server properties !")
            }
            add({
                    title: 'Minecraft Server stopping...',
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const setWeather = async (newWeather: string) => {
        try {
            const response = await fetch(API_URL + "/game/weather", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({weather: newWeather})
            });

            console.log(response)
        } catch (error) {
            console.log("Error while setting wheater")
        }
    }

    const setTime = async (newTime: string) => {
        try {

            const response = await fetch(API_URL + "/game/time", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({time: newTime})
            });

            console.log(response)
        } catch (error) {
            console.log("Error while setting wheater")
        }
    }

    return {
        startServer,
        stopServer,
        restartServer,
        setWeather,
        setTime
    }
}