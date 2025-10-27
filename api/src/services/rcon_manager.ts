import { Rcon } from "rcon-client";
import config from "../config/config";

export class RconManager {
    private rcon: Rcon | null = null;
    public isConnected: boolean = false;

    public async connect(): Promise<void> {
        this.rcon = new Rcon(config.minecraft.rcon);
        await this.rcon.connect();
        this.isConnected = true;
        console.log("RCON connected!");

        this.rcon.on('end', () => {
            this.isConnected = false;
            console.log("RCON connection closed.");
        });
    }

    public async sendCommand(command: string): Promise<string> {
        if (!this.rcon || !this.isConnected) {
            throw new Error("RCON is not connected.");
        }
        return await this.rcon.send(command);
    }

    public disconnect(): void {
        this.rcon?.end();
    }
}