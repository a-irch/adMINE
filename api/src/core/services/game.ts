import { BaseService } from "./base_service";
import { RconManager } from "../manager/rcon";
import { PlayerList } from "@admine/shared/types/game";

export class GameService extends BaseService {
    constructor(private readonly rcon: RconManager) {
        super();
    }

    public async getPlayers(): Promise<PlayerList> {
        try {
            const res = await this.rcon.sendCommand("list");
            const match = res.match(/There are (\d+) of a max of (\d+) players online:(.*)/);
            if (!match) return { online: 0, max: 0, list: [] };

            const onlineStr = match[1] || '0';
            const maxStr = match[2] || '0';
            const playerListString = (match[3] || '').trim();

            const online = parseInt(onlineStr, 10);
            const max = parseInt(maxStr, 10);
            
            const list = playerListString ? playerListString.split(', ') : [];

            return { online, max, list };
        } catch (err) {
            this.logError("Failed to get player list", err);
        }
    }

    public async getTime(): Promise<number> {
        try {
            const res = await this.rcon.sendCommand("time query gametime");
            const match = res.match(/The time is (\d+)/);
            if (!match) throw new Error("Could not parse game time");
            return Number(match[1]);
        } catch (err) {
            this.logError("Failed to get game time", err);
        }
    }

    public async setTime(time: number): Promise<string> {
        try {
            const res = await this.rcon.sendCommand(`time set ${time}`);
            if (!res.startsWith("Set the time to")) throw new Error("Failed to set game time");

            const response = `Game time set to ${time}`
            this.logInfo(response);
            return response;
        } catch (err) {
            this.logError("Failed to set game time", err);
        }
    }

    public async setWeather(weather: "clear" | "rain" | "thunder"): Promise<void> {
        try {
            await this.rcon.sendCommand(`weather ${weather}`);
            this.logInfo(`Weather set to ${weather}`);
        } catch (err) {
            this.logError("Failed to set weather", err);
        }
    }
}
