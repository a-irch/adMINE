export const AUTH = {
    RANDOM_PASSWORD_LENGTH : 12,
    ACCESS_TOKEN_DURATION_MINUTES : 15,
    REFRESH_TOKEN_DURATION_DAYS : 7
};

export const ADMINE = {
    DATABASE_FILE : "datas.db",
    SERVERS_FOLDER : "servers",
    SERVER_JAR_NAME : "server.jar", 
    MAP_FOLDER : "maps",
    DEFAULT_WORLD_NAME : "world"
}

export const RCON = {
    RECONNECT_ATTEMPT : 5,
    RECONNECT_DELAY : 3000,
    PORT : 25575,
    HOST : "localhost"
};

export const CONSOLE = {
    MAX_DURATION_MS : 30 * 60 * 1000 // 30 minutes
}
export const MONITORING = {
    MAX_DURATION_MS : 30 * 60 * 1000 // 30 minutes
}

export const POLLING_TIME = 5000;