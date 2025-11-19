import dotenv from "dotenv";

dotenv.config();

interface Config {
    jwt_secret : string,
    jwt_refresh_secret : string,
    port: number; 
    javaPath: string;
    admine : {
        homeFolder : string;
        dbFile : string;
        serversFolder : string;
    }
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
    jwt_secret : process.env.JWT_SECRET || "",
    jwt_refresh_secret : process.env.JWT_REFRESH_SECRET || "",
    port : Number(process.env.PORT) || 3000,
    javaPath : process.env.JAVA_PATH || "java",
    admine : {
        homeFolder : process.env.ADMINE_HOME_FOLDER || "/var/adMINE",
        dbFile : process.env.ADMINE_DB_FILE || "datas.db",
        serversFolder : process.env.ADMINE_SERVERS_FOLDER || "servers"
    },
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