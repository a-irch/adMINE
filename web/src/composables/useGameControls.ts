import { gameAPI } from "@/services/api/gameAPI"

export const useGameControls = (add: (toast: Partial<Toast>) => Toast) : {
    setTime : (time: string) => Promise<void>;
    setWeather : (weather: string) => Promise<void>;
} => {
    const setTime = async (time: string) => {
        try { 
            gameAPI.setTime(time)
            add({
                    title: `Game time set to ${time}`,
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while setting game time',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const setWeather = async (weather: string) => {
        try { 
            gameAPI.setWeather(weather)
            add({
                    title: `Game weather set to ${weather}`,
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while setting game weather',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    return {
        setTime, setWeather
    }
}