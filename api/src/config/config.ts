import dotenv from "dotenv";

dotenv.config();

interface Config {
    jwt_secret : string,
    jwt_refresh_secret : string,
    port: number; 
    javaPath: string;
    adMINE_root : string;
}


const config : Config = {
    jwt_secret : process.env.JWT_SECRET || "",
    jwt_refresh_secret : process.env.JWT_REFRESH_SECRET || "",
    port : Number(process.env.PORT) || 3000,
    javaPath : process.env.JAVA_PATH || "java",
    adMINE_root : process.env.ADMINE_HOME_FOLDER || "/var/adMINE",
    
}

export default config;