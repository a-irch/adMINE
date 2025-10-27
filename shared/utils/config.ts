import type {ServerProperties} from "../types/config"

interface UInputProps {
  type?: 'text' | 'number' | 'password';
  placeholder?: string;
}
interface USelectProps {
  options: { label: string, value: any }[];
  placeholder?: string;
}
interface USwitchProps {}

type FormField =
  | {
      input: 'UInput';
      name: string;
      description: string;
      props?: UInputProps;
    }
  | {
      input: 'USelect';
      name: string;
      description: string;
      props: USelectProps; 
    }
  | {
      input: 'USwitch';
      name: string;
      description: string;
      props?: USwitchProps;
    };

type ServerFormSchema = Partial<Record<keyof ServerProperties, FormField>>;

// All server property definitions, names, and descriptions are sourced from
// the excellent Minecraft Wiki community page:
// https://minecraft.fandom.com/wiki/Server.properties
// Many thanks to all contributors for maintaining this valuable resource.

export const ServerPropertiesFormSchema : ServerFormSchema = {
        "allow-flight": {
            input: "USwitch",
            name: "Allow Flight",
            description: "Allows users to use flight on the server while in Survival mode, if they have a mod that provides flight installed."
        },
        "allow-nether": {
            input: "USwitch",
            name: "Allow Nether",
            description: "Allows players to travel to the Nether."
        },
        "broadcast-console-to-ops": {
            input: "USwitch",
            name: "Broadcast Console to OPs",
            description: "Send console command outputs to all online operators."
        },
        "broadcast-rcon-to-ops": {
            input: "USwitch",
            name: "Broadcast RCON to OPs",
            description: "Send rcon console command outputs to all online operators."
        },
        "difficulty": {
            input: "USelect", 
            name: "Difficulty", 
            description : "Defines the difficulty (such as damage dealt by mobs and the way hunger and poison affects players) of the server.", 
            props : {
                options: [
                    { label: "Peaceful", value: "peaceful" },
                    { label: "Easy", value: "easy" },
                    { label: "Normal", value: "normal" },
                    { label: "Hard", value: "hard" }
                ]
            }
        },
        "enable-command-block": {
            input: "USwitch",
            name: "Enable Command Blocks",
            description: ""
        },
        "enable-jmx-monitoring": {
            input: "USwitch",
            name: "Enable JMX Monitoring",
            description: "Exposes an MBean with the Object name net.minecraft.server:type=Server and two attributes averageTickTime and tickTimes exposing the tick times in milliseconds."
        },
        "enable-rcon": {
            input: "USwitch",
            name: "Enable RCON",
            description: ""
        },
        "enable-status": {
            input: "USwitch",
            name: "Enable Status",
            description: "Makes the server appear as \"online\" on the server list."
        },
        "enable-query": {
            input: "USwitch",
            name: "Enable GS4",
            description: "Enables GameSpy4 protocol server listener. Used to get information about server."
        },
        "enforce-secure-profile": {
            input: "USwitch",
            name: "Enforce Secure Profile",
            description: "When this option is enabled, players without a Mojang-signed public key will not be able to connect to the server."
        },
        "enforce-whitelist": {
            input: "USwitch",
            name: "Enforce Whitelist",
            description: "When this option is enabled, users who are not present on the whitelist get kicked from the server after the server reloads the whitelist file."
        },
        "entity-broadcast-range-percentage": {
            input: "UInput",
            name: "Entity Broadcast Range Percentage",
            description: "Controls how close entities need to be before being sent to clients.",
            props: {
                type: "number"
            }
        },   
        "force-gamemode": {
            input: "USwitch",
            name: "Force Gamemode",
            description: "Force players to join in the default game mode."
        },
        "function-permission-level": {
            input: "USelect",
            name: "Function Permission Level",
            description: "Sets the default permission level for functions.",
            props : {
                options: [
                    { label: "Moderator", value: 1 },
                    { label: "Gamemaster", value: 2 },
                    { label: "Admin", value: 3 },
                    { label: "Owner", value: 4 }
                ]
            }
        },   
        "gamemode": {
            input: "USelect", 
            name: "Gamemode", 
            description : "Defines the mode of gameplay.", 
            props : {
                options: [
                    { label: "Survival", value: "survival" },
                    { label: "Creative", value: "creative" },
                    { label: "Adventure", value: "adventure" },
                    { label: "Spectator", value: "spectator" }
                ]
            }
        },
        "generate-structures": {
            input: "USwitch",
            name: "Generate Structures",
            description: "Defines whether structures (such as villages) can be generated."
        },
        "generator-settings": {
            input: "UInput",
            name: "Generator Settings",
            description: "The settings used to customize world generation.",
            props: {
                type: "text",
                placeholder: ""
            }
        },   // JSON : https://minecraft.fandom.com/wiki/Java_Edition_level_format#generatorOptions_tag_format
        "hardcore": {
            input: "USwitch",
            name: "Hardcore Mode",
            description: "When this option is enabled, server difficulty is ignored and set to hard and players are set to spectator mode if they die."
        },
        "hide-online-players": {
            input: "USwitch",
            name: "Hide Online Players",
            description: "When this option is enabled, a player list is not sent on status requests."
        },
        "initial-disabled-packs": {
            input: "UInput",
            name: "Initial Disable Packs",
            description: "List of datapacks to not be auto-enabled on world creation. ",
            props: {
                type: "text",
                placeholder: "pack1, pack2, pack3"
            }
        }, //
        "initial-enabled-packs": {
            input: "UInput",
            name: "Initial Enable Packs",
            description: "List of datapacks to be auto-enabled on world creation. ",
            props: {
                type: "text",
                placeholder: "pack1, pack2, pack3"
            }
        }, //
        "level-name": {
            input: "UInput",
            name: "Level Name",
            description: "This value is used as the world name and its folder name.",
            props: {
                type: "text",
                placeholder: "world"
            }
        },
        "level-seed": {
            input: "UInput",
            name: "Level Seed",
            description: "Sets a world seed for the player's world.",
            props: {
                type: "text",
                placeholder: ""
            }
        },
        "level-type": {
            input: "USelect", 
            name: "Level Type", 
            description : "Determines the world preset that is generated. ", 
            props : {
                options: [
                    { label: "Normal", value: "minecraft:normal" },
                    { label: "Flat", value: "minecraft:flat" },
                    { label: "Large Biomes", value: "minecraft:large_biomes" },
                    { label: "Amplified", value: "minecraft:amplified" },
                    { label: "Single Biome Surface", value: "minecraft:single_biome_surface" },
                    { label: "Buffet", value: "buffet" },
                    { label: "Default", value: "default_1_1" },
                    { label: "Customized", value: "customized" }
                ]
            }
        }, //
        "max-chained-neighbor-updates": {
            input: "UInput",
            name: "Max Chained Neighbor Updates",
            description: "Limiting the amount of consecutive neighbor updates before skipping additional ones. ",
            props: {
                type: "number"
            }
        },   
        "max-players": {
            input: "UInput",
            name: "Max Players",
            description: "Maximum number of players that can play on the server at the same time.",
            props: {
                type: "number"
            }
        },   
        "max-tick-time": {
            input: "UInput",
            name: "Max Tick Time",
            description: "The maximum number of milliseconds a single tick may take before the server watchdog stops the server.",
            props: {
                type: "number"
            }
        },   
        "max-world-size": {
            input: "UInput",
            name: "Max World Size",
            description: "Maximum possible size in blocks, expressed as a radius.",
            props: {
                type: "number"
            }
        },   
        "motd": {
            input: "UInput",
            name: "MOTD",
            description: "This is the message that is displayed in the server list of the client, below the name.",
            props: {
                type: "text",
                placeholder: "A Minecraft Server ..."
            }
        },
        "network-compression-threshold": {
            input: "UInput",
            name: "Network Compression Threshold",
            description: "Packets compression setting",
            props: {
                type: "number"
            }
        },   
        "online-mode": {
            input: "USwitch",
            name: "Online Mode",
            description: "Server checks connecting players against Minecraft account database."
        },
        "op-permission-level": {
            input: "USelect",
            name: "OPs Permission Level",
            description: " 	Sets the default permission level for ops.",
            props : {
                options: [
                    { label: "Moderator", value: 1 },
                    { label: "Gamemaster", value: 2 },
                    { label: "Admin", value: 3 },
                    { label: "Owner", value: 4 }
                ]
            }
        },   
        "player-idle-timeout": {
            input: "UInput",
            name: "Idle Timeout",
            description: "Players are kicked from the server if they are idle for more than that many minutes. ",
            props: {
                type: "number"
            }
        },   
        "prevent-proxy-connections": {
            input: "USwitch",
            name: "Prevent Proxy Connections",
            description: "If the ISP/AS from the server is different from Mojang Studios’ authentication server, the player gets kicked."
        },
        "previews-chat": {
            input: "USwitch",
            name: "Chat Previews",
            description: "When enabled, a server-controlled preview appears above the chat edit box, showing how the message will look when sent."
        },
        "pvp": {
            input: "USwitch",
            name: "PVP",
            description: "Player vs Player"
        },
        "query.port": {
            input: "UInput",
            name: "Query Port",
            description: "Port for the query server",
            props: {
                type: "number"
            }
        },   
        "rate-limit": {
            input: "UInput",
            name: "Rate Limit",
            description: "Maximum amount of packets a user can send before getting kicked.",
            props: {
                type: "number"
            }
        },   
        "rcon.password": {
            input: "UInput",
            name: "RCON Password",
            description: "Remote console protocol password",
            props: {
                type: "text",
                placeholder: ""
            }
        },
        "rcon.port": {
            input: "UInput",
            name: "RCON Port",
            description: "Remote console protocol port",
            props: {
                type: "number"
            }
        },   
        "resource-pack": {
            input: "UInput",
            name: "Resource Pack",
            description: "Optional URI to a resource pack. The player may choose to use it. ",
            props: {
                type: "text",
                placeholder: ""
            }
        },
        "resource-pack-prompt": {
            input: "UInput",
            name: "Resource Pack Prompt",
            description: "Optional, adds a custom message to be shown on resource pack prompt when a resource pack is forced",
            props: {
                type: "number"
            }
        },   
        "resource-pack-sha1": {
            input: "UInput",
            name: "Resource Pack SHA1",
            description: "Optional SHA-1 digest of the resource pack, in lowercase hexadecimal. It is recommended to specify this, because it is used to verify the integrity of the resource pack. ",
            props: {
                type: "text",
                placeholder: ""
            }
        },
        "require-resource-pack": {
            input: "UInput",
            name: "Force Resource Pack",
            description: "When this option is enabled, players will be prompted for a response and will be disconnected if they decline the required pack. ",
            props: {
                type: "text",
                placeholder: ""
            }
        },
        "server-ip": {
            input: "UInput",
            name: "Server IP",
            description: "",
            props: {
                type: "text",
                placeholder: ""
            }
        },
        "server-port": {
            input: "UInput",
            name: "Server Port",
            description: "",
            props: {
                type: "number"
            }
        },   
        "simulation-distance": {
            input: "UInput",
            name: "Simulation Distance",
            description: "Maximum distance from players that living entities may be located in order to be updated by the server (measured in chunks in each direction of the player)",
            props: {
                type: "number"
            }
        },   
        "snooper-enabled": {
            input: "USwitch",
            name: "Enable Snooper",
            description: "Sets whether the server sends snoop data regularly to http://snoop.minecraft.net. "
        },
        "spawn-animals": {
            input: "USwitch",
            name: "Animals Spawn",
            description: "Determines if animals can spawn. "
        },
        "spawn-monsters": {
            input: "USwitch",
            name: "Monster Spawn",
            description: "Determines if monster can spawn. "
        },
        "spawn-npcs": {
            input: "USwitch",
            name: "NPC Spawn",
            description: "Determines if non-player character can spawn. "
        },
        "spawn-protection": {
            input: "UInput",
            name: "Spawn Protection",
            description: "Determines the side length of the square spawn protection. If there are no ops set on the server, the spawn protection is disabled automatically as well. ",
            props: {
                type: "number"
            }
        },   
        "sync-chunk-writes": {
            input: "USwitch",
            name: "Sync Chunk Writes",
            description: "Enables synchronous chunk writes."
        },
        "text-filtering-config": {
            input: "UInput",
            name: "Text Filtering Config",
            description: "",
            props: {
                type: "text",
                placeholder: ""
            }
        }, // No info on wiki
        "use-native-transport": {
            input: "USwitch",
            name: "Native Transport",
            description: "Linux server performance improvements: optimized packet sending/receiving on Linux."
        },
        "view-distance": {
            input: "UInput",
            name: "View Distance",
            description: "Sets the amount of world data the server sends the client (measured in chunks in each direction of the player).",
            props: {
                type: "number"
            }
        },   
        "white-list": {
            input: "USwitch",
            name: "Whitelist",
            description: "Enables a whitelist on the server (users not on the whitelist cannot connect)."
        },
}