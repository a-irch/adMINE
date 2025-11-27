import { BaseService } from "./base_service";
import { RconManager } from "../manager/rcon";
import { promises as fs } from "fs";
import path from "path";
import { BannedIp, BannedPlayer, OpPlayer } from "@admine/shared/types/players";

export class PlayerService extends BaseService {

    private serverPath: string;
    
    constructor(
        serverPath: string,
        private readonly rcon: RconManager
    ) {
        super();
        this.serverPath = serverPath;
    }

    private handleCommonErrors(response: string, target: string): void {
        if (response === "That player does not exist") {
            this.logError(`Player '${target}' does not exist`);
        }
        if (response === "Invalid IP address") {
            this.logError(`'${target}' is not a valid IP address`);
        }
        if (response.includes("The player already is")) {
            this.logError(response)
        }
        throw new Error(`Command failed: ${response}`);
    }

    /* KICK */

    public async kickPlayer(player: string, reason?: string): Promise<void> {
        try {
            const command = reason ? `kick ${player} ${reason}` : `kick ${player}`;
            const res = await this.rcon.sendCommand(command);
            if (!res.startsWith("Kicked")) this.handleCommonErrors(res, player);
            this.logInfo(`Player ${player} kicked`);
        } catch (error) {
            this.logError(`Failed to kick player ${player}`, error);
        }
    }

    /* OPERATORS */
    public async getOppedList(): Promise<OpPlayer[]> {
        const file = path.join(this.serverPath, "ops.json");
        try {
            const data = await fs.readFile(file, "utf-8");
            return JSON.parse(data) || [];
        } catch (err: any) {
            if (err.code === "ENOENT") {
                this.logWarn("ops.json not found, returning empty list");
                return [];
            }
            this.logError("Failed to read ops.json", err);
        }
    }

    public async addOp(player: string): Promise<void> {
        const res = await this.rcon.sendCommand(`op ${player}`);
        if (!res.includes("Made")) this.handleCommonErrors(res, player);
        this.logInfo(`Player ${player} added as operator`);
    }

    public async removeOp(player: string): Promise<void> {
        const res = await this.rcon.sendCommand(`deop ${player}`);
        if (!res.includes("no longer")) this.handleCommonErrors(res, player);
        this.logInfo(`Player ${player} removed from operators`);
    }

    /* BANNED PLAYERS */
    public async getBannedPlayers(): Promise<BannedPlayer[]> {
        return this.readListFile("banned-players.json");
    }

    public async getBannedIps(): Promise<BannedIp[]> {
        return this.readListFile("banned-ips.json");
    }

    private async readListFile(fileName: string): Promise<any[]> {
        if (!this.serverPath) return [];
        const file = path.join(this.serverPath, fileName);
        try {
            const data = await fs.readFile(file, "utf-8");
            return JSON.parse(data) || [];
        } catch (err: any) {
            if (err.code === "ENOENT") {
                this.logWarn(`${fileName} not found, returning empty list`);
                return [];
            }
            this.logError(`Failed to read ${fileName}`, err);
        }
    }

    public async banPlayer(player: string, reason?: string): Promise<void> {
        const command = reason ? `ban ${player} ${reason}` : `ban ${player}`;
        const res = await this.rcon.sendCommand(command);
        if (!res.startsWith("Banned")) this.handleCommonErrors(res, player);
        this.logInfo(`Player ${player} banned`);
    }

    public async unbanPlayer(player: string): Promise<void> {
        const res = await this.rcon.sendCommand(`pardon ${player}`);
        if (!res.startsWith("Unbanned")) this.handleCommonErrors(res, player);
        this.logInfo(`Player ${player} unbanned`);
    }

    public async banIp(ip: string, reason?: string): Promise<void> {
        const command = reason ? `ban-ip ${ip} ${reason}` : `ban-ip ${ip}`;
        const res = await this.rcon.sendCommand(command);
        if (!res.startsWith("Banned IP")) this.handleCommonErrors(res, ip);
        this.logInfo(`IP ${ip} banned`);
    }

    public async unbanIp(ip: string): Promise<void> {
        const res = await this.rcon.sendCommand(`pardon-ip ${ip}`);
        if (!res.startsWith("Unbanned IP")) this.handleCommonErrors(res, ip);
        this.logInfo(`IP ${ip} unbanned`);
    }

    public setServerPath(path: string) {
        this.serverPath = path;
        this.logInfo(`Player service path updated to : ${this.serverPath}`);
    }
}
