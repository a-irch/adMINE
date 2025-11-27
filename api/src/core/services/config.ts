import { BaseService } from "./base_service";
import { readFileSync, writeFileSync } from "fs";
import { ServerProperties } from "@admine/shared/types/config";

export class ConfigService extends BaseService {
    private path: string;

    constructor(serverPath: string) {
        super();
        this.path = `${serverPath}/server.properties`;
    }

    public getParsedProperties(): ServerProperties | any {
        if (!this.path || this.path === "/server.properties") return {};
        try {
            const result: Record<string, any> = {};
            const data = readFileSync(this.path, "utf8");

            data.split(/\r?\n/).forEach((line) => {
                if (!line || line.trim().startsWith("#")) return;
                const [key, ...val] = line.split("=");
                if (!key) return;
                const rawValue = val.join("=").trim();
                let value: string | number | boolean = rawValue;
                if (/^(true|false)$/i.test(rawValue)) value = rawValue === "true";
                else if (!isNaN(Number(rawValue))) value = Number(rawValue);
                result[key.trim()] = value;
            });

            return result as ServerProperties;
        } catch (err) {
            this.logError("Failed to parse server.properties", err);
        }
    }

    public writeProperties(properties: ServerProperties): void {
        try {
            const lines: string[] = [];

            for (const [key, value] of Object.entries(properties)) {
                let formattedValue = String(value);
                
                formattedValue = formattedValue
                    .replace(/\r/g, "")
                    .replace(/\n/g, "\\n");

                lines.push(`${key}=${formattedValue}`);
            }

            const header =
                "# Minecraft server properties\n" +
                `# Updated by adMINE at ${new Date().toISOString()}\n`;

            const content = header + lines.join("\n") + "\n";
            writeFileSync(this.path, content, "utf8");

            this.logInfo("server.properties updated successfully");
        } catch (err) {
            this.logError("Failed to write server.properties", err);
        }
    }

    public getWhiteList(): boolean {
        const props = this.getParsedProperties();
        if (typeof props["white-list"] !== "boolean")
            this.logError("Missing or invalid whitelist property");
        return props["white-list"];
    }

    public setServerPath (serverPath : string) : void {
        this.path = `${serverPath}/server.properties`;
        this.logInfo(`Config path updated to : ${this.path}`)
    }
}
