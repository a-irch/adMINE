import { config } from "../../project_config"
import { type BannedIp, type BannedPlayer, type OpPlayer } from "@admine/shared/types/players";

export const usePlayers = () : {
    fetchOps : () => Promise<OpPlayer[]>;
    fetchBanned : () => Promise<BannedPlayer[]>
    fetchBannedIp : () => Promise<BannedIp[]>
    unban : (player: string) => Promise<void> 
    unbanIp : (ip: string) => Promise<void> 
    deop : (player: string) => Promise<void>
} => {
    const fetchOps = async () : Promise<OpPlayer[]> => {

        const response = await fetch(`${config.API_URL}/players/op`);

        if (!response.ok) {
            throw new Error(`Error while fetching list of operators : ${response.statusText}`)
        }

        return response.json();
    }
    const deop = async (player: string) : Promise<void> => {
        try {

            const response = await fetch(config.API_URL + "/players/op", {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({player})
            });

            console.log(response)
        } catch (error) {
            console.log("Error while deop player")
        }
    }

    const fetchBanned = async () : Promise<BannedPlayer[]> => {

        const response = await fetch(`${config.API_URL}/players/ban`);

        if (!response.ok) {
            throw new Error(`Error while fetching list of banned players : ${response.statusText}`)
        }

        return response.json();
    }
    const unban = async (player: string) : Promise<void> => {
        try {

            const response = await fetch(config.API_URL + "/players/ban", {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({player})
            });

            console.log(response)
        } catch (error) {
            console.log("Error while unban player")
        }
    }
    const fetchBannedIp = async () : Promise<BannedIp[]> => {

        const response = await fetch(`${config.API_URL}/players/ban-ip`);

        if (!response.ok) {
            throw new Error(`Error while fetching list of banned ip : ${response.statusText}`)
        }

        return response.json();
    }
    const unbanIp = async (ip: string) : Promise<void> => {
        try {

            const response = await fetch(config.API_URL + "/players/ban-ip", {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ip})
            });

            console.log(response)
        } catch (error) {
            console.log("Error while unban player")
        }
    }

    return {
        fetchOps,
        fetchBanned, 
        fetchBannedIp,
        unban,
        unbanIp,
        deop
    }
}