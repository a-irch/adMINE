import { httpClient } from "./httpClient";

export const playerAPI = {
    op : (player : string) => 
        httpClient('/players/op', {
            method : "POST", 
            body : JSON.stringify({player})
        }),
    kick : (player : string, reason? : string) => 
        httpClient('/players/kick', {
            method : "POST", 
            body : JSON.stringify({player, ...(reason && { reason })})
        }),
    ban : (player : string, reason? : string) => 
        httpClient('/players/ban', {
            method : "POST", 
            body : JSON.stringify({player, ...(reason && { reason })})
        }),
    banIp : (ip : string, reason? : string) => 
        httpClient('/players/ban-ip', {
            method : "POST", 
            body : JSON.stringify({ip, ...(reason && { reason })})
        }),

    deop : (player : string) => 
        httpClient('/players/op', {
            method : "DELETE", 
            body : JSON.stringify({player})
        }),
    unban : (player : string) => 
        httpClient('/players/ban', {
            method : "DELETE", 
            body : JSON.stringify({player})
        }),
    unbanIp : (ip : string) => 
        httpClient('/players/ban-ip', {
            method : "DELETE", 
            body : JSON.stringify({ip})
        }),

    getOp : () => 
        httpClient('/players/op', {method : "GET"}),
    getBan : () => 
        httpClient('/players/ban', {method : "GET"}),
    getBanIp : () => 
        httpClient('/players/ban-ip', {method : "GET"})
}