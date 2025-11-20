import { Rcon } from "rcon-client";
import config from "../../config/config";
import logger from "../../config/logger";
import { RCON } from "../../config/constants";

export class RconManager {
    private rcon: Rcon | null = null;
    public isConnected = false;
    private rcon_password : string = config.minecraft.rcon.password

    public async connect(): Promise<void> {
        if (this.rcon) {
            this.rcon.end().catch(() => {});
            this.rcon = null;
        }
        this.rcon = new Rcon({
            host : config.minecraft.rcon.host,
            port : config.minecraft.rcon.port,
            password: this.rcon_password
        });
        await this.rcon.connect();
        this.isConnected = true;

        this.rcon.on("end", () => {
            this.isConnected = false;
            this.rcon = null;
            logger.info("RCON connection closed.");
        });

        logger.info("RCON connected successfully!");
    }

    public async connectionWithRetry(): Promise<void> {
        for (let attempt = 1; attempt <= RCON.RECONNECT_ATTEMPT; attempt++) {
            try {
                await this.connect();
                return;
            } catch (err: any) {
                logger.warn(`RCON attempt ${attempt} failed`, err.message);
                if (attempt < RCON.RECONNECT_ATTEMPT) {
                    await new Promise((r) => setTimeout(r, RCON.RECONNECT_DELAY));
                }
            }
        }
        throw new Error("Failed to connect to RCON after multiple attempts.");
    }

    public async stopServer() {
        await this.sendCommand("stop");
        this.disconnect();
    }

    public setRCONPassword (password : string) : void {
        this.rcon_password = password
    }

    public async sendCommand(command: string): Promise<string> {
        if (!this.rcon || !this.isConnected) throw new Error("RCON not connected");
        return this.rcon.send(command);
    }

    public disconnect(): void {
        this.rcon?.end();
    }
}
