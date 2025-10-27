import dotenv from "dotenv";

dotenv.config();

interface Config {
    port: number; 
    javaPath: string;
    minecraft : {
        serverPath: string;
        jarFile: string;
        rcon: {
            password : string;
            port : number;
            host: string;
        }
    }
}


const config : Config = {
    port : Number(process.env.PORT) || 3000,
    javaPath : process.env.JAVA_PATH || "java",
    minecraft : {
        serverPath : process.env.SERVER_PATH || "/defaultMcServerPath",
        jarFile : process.env.JAR_FILE ||"server.jar",
        rcon: {
            password : process.env.RCON_PASSWORD || "",
            port : Number(process.env.RCON_PORT) || 25575,
            host : process.env.RCON_HOST || "localhost",
        }
    }
}

export default config;