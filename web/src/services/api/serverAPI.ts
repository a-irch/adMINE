import { httpClient } from "./httpClient";

export const serverAPI = {
    start : (init_memory : number, max_memory : number) => httpClient('/server/start', { method: 'POST', body: JSON.stringify({ init_memory, max_memory }) }),
    restart : (init_memory : number, max_memory : number) => httpClient('/server/restart', { method: 'POST', body: JSON.stringify({ init_memory, max_memory }) }),
    stop : () => httpClient('/server/stop', { method: 'POST' })
}