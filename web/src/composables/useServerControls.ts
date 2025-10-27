import { config } from "../../project_config"

const API_URL = config.API_URL;

export const useServerControls = () : {
    setWeather : (newWeather: string) => Promise<void>;
    setTime : (newTime: string) => Promise<void>
} => {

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
        setWeather,
        setTime
    }
}