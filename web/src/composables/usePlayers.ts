import { playerAPI } from "@/services/api/playerAPI";
import { type BannedIp, type BannedPlayer, type OpPlayer } from "@admine/shared/types/players";

export const usePlayers = (add: (toast: Partial<Toast>) => Toast) : {
    fetchOps : () => Promise<OpPlayer[]>;
    fetchBanned : () => Promise<BannedPlayer[]>
    fetchBannedIp : () => Promise<BannedIp[]>
    op : (player : string) => Promise<void>
    kick : (player : string, reason? : string) => Promise<void>
    ban : (player: string, reason?: string) => Promise<void>
    banip : (ip: string, reason?: string) => Promise<void>
    unban : (player: string) => Promise<void> 
    unbanIp : (ip: string) => Promise<void> 
    deop : (player: string) => Promise<void>
} => {

    const fetchOps = async () : Promise<OpPlayer[]> => {
        const response = await playerAPI.getOp();
        return response;
    }
    const fetchBanned = async () : Promise<BannedPlayer[]> => {
        const response = await playerAPI.getBan();
        return response;
    }
    const fetchBannedIp = async () : Promise<BannedIp[]> => {
        const response = await playerAPI.getBanIp();
        return response;
    }

    const op = async(player : string) : Promise<void> => {
        try {
            await playerAPI.op(player)
            add({
                    title: `${player} has been opped`,
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while opping player',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const kick = async(player : string, reason? : string) : Promise<void> => {
        try {
            await playerAPI.kick(player, reason)
            add({
                    title: `${player} has been kicked`,
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while kicking player',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const ban = async(player : string, reason? : string) : Promise<void> => {
        try {
            await playerAPI.ban(player, reason)
            add({
                    title: `${player} has been banned`,
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while banning player',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const banip = async(ip : string, reason? : string) : Promise<void> => {
        try {
            await playerAPI.banIp(ip, reason)
            add({
                    title: `${ip} has been banned (ip)`,
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while banning IP',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const deop = async (player: string) : Promise<void> => {
        try {
            await playerAPI.deop(player)
            add({
                    title: `${player} has been deopped`,
                    icon: 'i-lucide-circle-check',
                    color: "info"
            ,   })
        } catch (error : any) {
            add({
                    title: 'Error while deopping player',
                    icon: 'i-lucide-circle-x',
                    color: "error"
                })
            throw new Error("Error while fetching server properties : " + error);
        }
    }
    
    const unban = async (player: string) : Promise<void> => {
        try {
            await playerAPI.unban(player)
            add({
                title: `${player} has been unbanned`,
                icon: 'i-lucide-circle-check',
                color: "info"
            })
        } catch (error : any) {
            add({
                title: 'Error while unbanning player',
                icon: 'i-lucide-circle-x',
                color: "error"
            })
            throw new Error("Error while fetching server properties : " + error);
        }
    }
    
    const unbanIp = async (ip: string) : Promise<void> => {
        try {
            await playerAPI.unbanIp(ip)
            add({
                title: `${ip} has been unbanned (ip)`,
                icon: 'i-lucide-circle-check',
                color: "info"
            })
        } catch (error : any) {
            add({
                title: 'Error while unbanning player ip',
                icon: 'i-lucide-circle-x',
                color: "error"
            })
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    return {
        fetchOps,
        fetchBanned, 
        fetchBannedIp,
        op,
        kick,
        ban,
        banip,
        unban,
        unbanIp,
        deop
    }
}