export type Difficulty = "peaceful" | "easy" | "normal" | "hard";
export type Gamemode = "survival" | "creative" | "adventure" | "spectator";
export type LevelType = "minecraft:normal" | "minecraft:flat" | "minecraft:large_biomes" | "minecraft:amplified" |
                        "minecraft:single_biome_surface" | "buffet" | "default_1_1" | "customized";

export interface ServerProperties {
    "allow-flight": boolean;
    "allow-nether": boolean;
    "broadcast-console-to-ops": boolean;
    "broadcast-rcon-to-ops": boolean;
    "difficulty": Difficulty;
    "enable-command-block": boolean;
    "enable-jmx-monitoring": boolean;
    "enable-rcon": boolean;
    "enable-status": boolean;
    "enable-query": boolean;
    "enforce-secure-profile": boolean;
    "enforce-whitelist": boolean;
    "entity-broadcast-range-percentage": number; // integer (10-1000)


    "force-gamemode": boolean;
    "function-permission-level": number;
    "gamemode": Gamemode;
    "generate-structures": boolean;
    "generator-settings": string; // JSON : https://minecraft.fandom.com/wiki/Java_Edition_level_format#generatorOptions_tag_format
    "hardcore": boolean;
    "hide-online-players": boolean,
    "initial-disabled-packs": string; //
    "initial-enabled-packs": string; //
    "level-name": string;
    "level-seed": string;
    "level-type": LevelType; //
    
    "max-chained-neighbor-updates": number;
    "max-players": number;
    "max-tick-time": number;
    "max-world-size": number;
    "motd": string;
    "network-compression-threshold": number;
    "online-mode": boolean;
    "op-permission-level": number;
    "player-idle-timeout": number;
    "prevent-proxy-connections": boolean;
    "previews-chat": boolean;
    "pvp": boolean;
    "query.port": number;
    "rate-limit": number;
    "rcon.password": string;
    "rcon.port": number;
    "resource-pack": string;
    "resource-pack-prompt": number;
    "resource-pack-sha1": string;
    "require-resource-pack": string;
    "server-ip": string;
    "server-port": number;
    "simulation-distance": number;
    "snooper-enabled": boolean;
    "spawn-animals": boolean;
    "spawn-monsters": boolean;
    "spawn-npcs": boolean;
    "spawn-protection": number;
    "sync-chunk-writes": boolean;
    "text-filtering-config": string; // No info on wiki
    "use-native-transport": boolean;
    "view-distance": number;
    "white-list": boolean;
}