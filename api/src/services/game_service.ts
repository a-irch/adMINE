import { GameTime, PlayerList } from "@admine/shared/types/game";
import { RconManager } from "./rcon_manager";

export class GameService {
    constructor(private rconManager: RconManager) {}

    public async getPlayers(): Promise<PlayerList> {
        const response = await this.rconManager.sendCommand('list');
        
        const match = response.match(/There are (\d+) of a max of (\d+) players online:(.*)/);

        if (!match) {
            return { online: 0, max: 0, list: [] };
        }

        const onlineStr = match[1] || '0';
        const maxStr = match[2] || '0';
        const playerListString = (match[3] || '').trim();

        const online = parseInt(onlineStr, 10);
        const max = parseInt(maxStr, 10);
        
        const list = playerListString ? playerListString.split(', ') : [];

        return { online, max, list };
    }

    public async getTime() : Promise<number> {
       const response = await this.rconManager.sendCommand('time query gametime');
        
        const match = response.match(/The time is (\d+)/);

        if (!match || !match[1]) {
            throw new Error("Could not parse game time from RCON response.");
        }

        const totalTicks = parseInt(match[1], 10);
        
        return totalTicks;
    }

    public async setTime(time : number) : Promise<void> {
        const response = await this.rconManager.sendCommand(`time set ${time}`);

        const match = response.startsWith("Set the time to ")

        if (!match) {
            throw new Error("Error while setting time, please specify a float");
        }
    }

    public async setWeather(weather : string) : Promise<void> {
        const response = await this.rconManager.sendCommand(`weather ${weather}`);

        const match = response.startsWith("Set the weather to ")

        if (!match) {
            throw new Error("Error while setting weather, please use clear, rain or thunder");
        }
    }
}