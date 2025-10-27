import { ChildProcess, spawn } from "child_process";
import EventEmitter from "events";
import config from "../config/config";

export class ServerProcessManager extends EventEmitter {
    private process : ChildProcess | null = null;
    private lastStart : Date | null = null;
    private lastStop : Date | null = null;

    public start(serverPath: string, jarFile: string, memory: string) : void {
        if (this.process) {
            throw new Error("Server process is already running.");
        }

        this.emit('starting');
        const command: string = config.javaPath;
        const args: string[] = [...memory.split(' '), '-jar', jarFile, 'nogui'];
        this.process = spawn(command, args, { cwd: serverPath });

        this.process.stdout?.on('data', (data: Buffer) => {
            const log = data.toString();
            this.emit('console-output', log);
            if (log.includes("Done")) {
                this.lastStart = new Date();
                this.emit('online');
            }
            if (log.includes("joined the game") || log.includes("left the game")) {
                this.emit('player-change')
            }
        });

        this.process.on('close', () => {
            this.process = null;
            this.lastStop = new Date();
            this.emit('offline');
        });

        this.process.on('error', (err: Error) => {
            this.emit('error', err);
        });
    }

    public stop(): void {
        if (!this.process) {
            throw new Error("Server process is not running.");
        }
        this.emit('stopping');
        this.process.stdin?.write("stop\n");
    }
 
    public kill(): void {
        this.process?.kill('SIGKILL');
    }

    public isRunning() : boolean {
        return this.process != null;
    }

    public getPID() : number | undefined {
        return this.process?.pid;
    }

    public getLastStop() : Date | null {
        return this.lastStop;
    }
    public getLastStart() : Date | null {
        return this.lastStart;
    }
} 