import { ChildProcess, spawn } from "child_process";
import EventEmitter from "events";
import config from "../../config/config";
import { ADMINE } from "../../config/constants";

export class ServerProcessManager extends EventEmitter {
    private process: ChildProcess | null = null;
    private cwd : string = "";

    public start(memoryArgs: string): void {
        if (this.process) throw new Error("Server process already running");

        this.emit("starting");
        const args = [...memoryArgs.split(" "), "-jar", ADMINE.SERVER_JAR_NAME, "nogui"];
        this.process = spawn(config.javaPath, args, { cwd: this.cwd });
        this.process.stdout?.on("data", (data: Buffer) => {
            const log = data.toString();
            this.emit("console-output", log);
            if (log.includes("Done")) this.emit("online");
        });

        this.process.on("close", () => {
            this.process = null;
            setTimeout(() => this.emit("offline"), 4000);
        });

        this.process.on("error", (err) => this.emit("error", err));
    }

    public kill(): void {
        this.process?.kill("SIGKILL");
    }

    public isRunning(): boolean {
        return this.process != null;
    }

    public getPID(): number | undefined {
        return this.process?.pid;
    }

    public setCwd(path : string) {
        this.cwd = path
    }
}
