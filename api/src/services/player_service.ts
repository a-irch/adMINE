import { BannedIp, BannedPlayer, type OpPlayer } from "@admine/shared/types/players";
import { promises as fs } from 'fs';
import path from "path";
import logger from "../config/logger";
import { RconManager } from "./rcon_manager";

export class PlayerService {
    constructor(
        private readonly serverPath: string,
        private rconManager: RconManager
    ) {};

    private handleCommonErrors(response: string, target: string): void {
        if (response === `That player does not exist`) {
            throw new Error(`Player '${target}' does not exist.`);
        }
        if (response === `Invalid IP address`) {
            throw new Error(`'${target}' is not a valid IP address.`);
        }
    }

    /* OPERATORS */
    public async getOppedList() : Promise<OpPlayer[]> {
        const opsFilePath = path.join(this.serverPath, 'ops.json');
        try {
            const data = await fs.readFile(opsFilePath, 'utf-8');
            const opsList: OpPlayer[] = JSON.parse(data);
            return opsList || [];
        } catch (error: any) {
            if (error.code === 'ENOENT') {
                logger.warn('ops.json not found. Returning empty list.');
                return [];
            }
            logger.error('Failed to read or parse ops.json:', error);
            throw new Error('Could not read ops.json');
        }
    }

     public async addOp (player: string) : Promise<void> {
        const response = await this.rconManager.sendCommand(`op ${player}`);
        const match = (response === `Made ${player} a server operator`);
        
        if (!match) {
            this.handleCommonErrors(response, player)
            const nothingChangedLog = "Nothing changed. The player already is an operator"
            if (response === nothingChangedLog) {
                throw new Error(nothingChangedLog)
            }
            throw new Error("Error while trying to op "+ player)
        }
     }
     public async removeOp (player: string) : Promise<void> {
        const response = await this.rconManager.sendCommand(`deop ${player}`);
        const match = (response === `Made ${player} no longer a server operator`);
        
        if (!match) {
            this.handleCommonErrors(response, player)
            const nothingChangedLog = "Nothing changed. The player is not an operator"
            if (response === nothingChangedLog) {
                throw new Error(nothingChangedLog)
            }
            throw new Error("Error while trying to deop "+ player)
        }
     }

     /* BANNED */
     public async getBannedPlayers() : Promise<BannedPlayer[]> {
        const banPlayerFilePath = path.join(this.serverPath, 'banned-players.json');
        try {
            const data = await fs.readFile(banPlayerFilePath, 'utf-8');
            const banPlayer: BannedPlayer[] = JSON.parse(data);
            return banPlayer || [];
        } catch (error: any) {
            if (error.code === 'ENOENT') {
                logger.warn('banned-players.json not found. Returning empty list.');
                return [];
            }
            logger.error('Failed to read or parse banned-players.json:', error);
            throw new Error('Could not read banned-players.json');
        }
    }

     public async banPlayer(player: string, reason?: string): Promise<void> {
        const command = `ban ${player} ${reason || ''}`.trim();
        const response = await this.rconManager.sendCommand(command);
        
        // On utilise startsWith car la raison est incluse dans la réponse
        const match = response.startsWith(`Banned ${player}`);
        
        if (!match) {
            this.handleCommonErrors(response, player);
            const nothingChangedLog = `Nothing changed. The player is already banned`;
            if (response === nothingChangedLog) {
                throw new Error(nothingChangedLog);
            }
            throw new Error(`Error while trying to ban ${player}`);
        }
    }

    public async unbanPlayer(player: string): Promise<void> {
        const response = await this.rconManager.sendCommand(`pardon ${player}`);
        const match = (response === `Unbanned ${player}`);
        
        if (!match) {
            this.handleCommonErrors(response, player);
            const nothingChangedLog = `Nothing changed. The player is not banned`;
            if (response === nothingChangedLog) {
                throw new Error(nothingChangedLog);
            }
            throw new Error(`Error while trying to unban ${player}`);
        }
    }

    public async getBannedIps(): Promise<BannedIp[]> {
        const banIpFilePath = path.join(this.serverPath, 'banned-ips.json');
        try {
            const data = await fs.readFile(banIpFilePath, 'utf-8');
            const banIpList: BannedIp[] = JSON.parse(data);
            return banIpList || [];
        } catch (error: any) {
            if (error.code === 'ENOENT') {
                logger.warn('banned-ips.json not found. Returning empty list.');
                return [];
            }
            logger.error('Failed to read or parse banned-ips.json:', error);
            throw new Error('Could not read banned-ips.json');
        }
    }

    public async banIp(ip: string, reason?: string): Promise<void> {
        const command = `ban-ip ${ip} ${reason || ''}`.trim();
        const response = await this.rconManager.sendCommand(command);
        
        // The success response includes the IP
        const match = response.startsWith(`Banned IP`);
        
        if (!match) {
            this.handleCommonErrors(response, ip); // This should check for "Invalid IP address"
            const nothingChangedLog = `Nothing changed. That IP is already banned`;
            if (response === nothingChangedLog) {
                throw new Error(nothingChangedLog);
            }
            throw new Error(`Error while trying to ban IP ${ip}`);
        }
    }

    public async unbanIp(ip: string): Promise<void> {
        const response = await this.rconManager.sendCommand(`pardon-ip ${ip}`);
        const match = (response === `Unbanned IP ${ip}`);
        
        if (!match) {
            this.handleCommonErrors(response, ip);
            const nothingChangedLog = `Nothing changed. That IP is not banned`;
            if (response === nothingChangedLog) {
                throw new Error(nothingChangedLog);
            }
            throw new Error(`Error while trying to unban IP ${ip}`);
        }
    }


     /* WHITELIST */
}