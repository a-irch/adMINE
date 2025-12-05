import { EventEmitter, Readable } from "stream";
import logger from "../../config/logger";
import { MojangService } from "./mojang";
import * as fs from "fs"
import { finished } from "stream/promises";
import path from "path";
import { ADMINE } from "../../config/constants";
import { db } from "../../db";
import { servers } from "../../db/schema";
import { eq } from "drizzle-orm";
import config from "../../config/config";
import { spawn } from "child_process";

export class InstallerService extends EventEmitter{
    private mojangServie : MojangService;

    constructor(){super(); this.mojangServie = new MojangService()}

    public async installInstance(id: number, destination : string, downloadUrl : string) {
        logger.info("Starting download for new instance at " + destination);

        try {
            await this.downloadFile(downloadUrl, path.join(destination, ADMINE.SERVER_JAR_NAME));

            await this.updateStatus(id, "INSTALLING");
            logger.info(`New Instance download completed successfully.`);

            logger.info("Starting installation for new instance");
            await this.runFirstBoot(destination);

            await this.updateStatus(id, "NEEDS_EULA");
            logger.info(`New Instance installation completed successfully.`);
        } catch (error : any) {
            logger.error(`New Instance installation failed`, error.message);
            
            await this.updateStatus(id, "ERROR");
        }
    }

    private async updateStatus (id : number, newStatus : string) : Promise<void> {
        await db.update(servers)
                .set({ status: newStatus })
                .where(eq(servers.id, id))
                .run();
        this.emit("installation:status", { id, status: newStatus });
    }

    private async downloadFile (url : string, destination : string) : Promise<void> {
        const response = await fetch(url);

        if (!response.ok || !response.body) {
            throw new Error(`Failed to download file: ${response.statusText}`);
        }

        const fileStream = fs.createWriteStream(destination);
        const nodeStream = Readable.fromWeb(response.body as any);

        await finished(nodeStream.pipe(fileStream));
    }

    private async runFirstBoot (cwd : string) : Promise<void> {
        return new Promise((resolve, reject) => {
            const process = spawn(config.javaPath, ["-jar", ADMINE.SERVER_JAR_NAME, "nogui"], {
                cwd: cwd,
                stdio: 'ignore'
            });

            let isDone = false;

            const finish = () => {
                if (!isDone) {
                    isDone = true;
                    process.kill();
                    resolve();
                }
            };

            process.stdout?.on('data', (data) => {
                const line = data.toString();
                if (line.includes("For help, type") || line.includes("Done")) {
                    logger.info("New server started (Legacy), files generated. Killing process.")
                    finish();
                }
            })

            const timeout = setTimeout(() => {
                logger.warn("[Installer] First boot timed out, forced kill.");
                finish();
            }, 30000);

            process.on('close', (code) => {
                clearTimeout(timeout);
                logger.info(`[Installer] First boot finished with code ${code}`);
                finish()
            });

            process.on('error', (err) => {
                clearTimeout(timeout);
                reject(err);
            });
        });
    }
}