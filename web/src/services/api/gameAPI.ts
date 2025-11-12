import { httpClient } from "./httpClient";

export const gameAPI = {
    setTime : (time: string) => httpClient('/game/time', {method: 'POST', body : JSON.stringify({time})}),
    setWeather : (weather: string) => httpClient('/game/weather', {method: 'POST', body : JSON.stringify({weather})})
}