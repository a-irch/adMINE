import { httpClient } from "./httpClient";

export const serverAPI = {
    status : () => httpClient('/server/status'),
    start : () => httpClient('/server/start', { method: 'POST' }),
    restart : () => httpClient('/server/restart', { method: 'POST' }),
    stop : () => httpClient('/server/stop', { method: 'POST' })
}