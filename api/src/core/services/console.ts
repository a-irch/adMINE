import { EventEmitter } from "stream";
import { CONSOLE } from "../../config/constants";
import { LogEntry } from "@admine/shared/types/server";

export class ConsoleService extends EventEmitter {
    private logBuffer: LogEntry[] = [];
    private maxDurationMs: number = CONSOLE.MAX_DURATION_MS;

    constructor() {
        super();
    }

    public handleOutput(line: string) {
        const lines = line.split("\n").map((l) => l.trim()).filter(Boolean);
        for (const line of lines) {
            const entry: LogEntry = { timestamp: new Date(), line };
            this.append(entry);
            this.emit("console:log", `[${entry.timestamp.toISOString()}] ${entry.line}`);
            this.parseLine(line);
        }
    }

    private append(entry: LogEntry) {
        this.logBuffer.push(entry);
        this.cleanOld();
    }

    private cleanOld() {
        const cutoff = Date.now() - this.maxDurationMs;
        this.logBuffer = this.logBuffer.filter((e) => e.timestamp.getTime() > cutoff);
    }

    public getRecentLogs(): string[] {
        return this.logBuffer.map((e) => `[${e.timestamp.toISOString()}] ${e.line}`);
    }

    private parseLine(line: string) {
        // Player Event :
        if (line.includes("joined the game") || line.includes("left the game")) {
            this.emit("game:players");
        }
    }
}