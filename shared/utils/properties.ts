import type {ServerProperties} from "../types/config"

export type InputType = 'toggle' | 'select' | 'number' | 'text' | 'textarea'

export interface BaseFieldConfig {
  key: keyof ServerProperties
  label: string
  description: string
  type: InputType
}

export interface ToggleFieldConfig extends BaseFieldConfig {
  type: 'toggle',
}

export interface SelectFieldConfig extends BaseFieldConfig {
  type: 'select'
  options: Array<{ label: string; value: string | number }>
}

export interface NumberFieldConfig extends BaseFieldConfig {
  type: 'number'
  min?: number
  max?: number
  step?: number
  placeholder?: string
}

export interface TextFieldConfig extends BaseFieldConfig {
  type: 'text' | 'textarea'
  placeholder?: string
  maxLength?: number
}

export type FieldConfig = 
  | ToggleFieldConfig 
  | SelectFieldConfig 
  | NumberFieldConfig 
  | TextFieldConfig

export const ServerPropertiesFields : FieldConfig[] = [
    {
        key : "allow-flight",
        type: 'toggle',
        label: "Allow Flight",
        description: "Allows users to use flight on the server while in Survival mode, if they have a mod that provides flight installed."
    },
    {
        key : "allow-nether",
        type: 'toggle',
        label: "Allow Nether",
        description: "Allows players to travel to the Nether."
    },
    {
        key : "broadcast-console-to-ops",
        type: 'toggle',
        label: "Broadcast Console to OPs",
        description: "Send console command outputs to all online operators."
    },
    {
        key : "broadcast-rcon-to-ops",
        type: 'toggle',
        label: "Broadcast RCON to OPs",
        description: "Send rcon console command outputs to all online operators."
    },
    {
        key: "difficulty",
        type: 'select', 
        label: "Difficulty", 
        description : "Defines the difficulty (such as damage dealt by mobs and the way hunger and poison affects players) of the server.", 
        options: [
            { label: "Peaceful", value: "peaceful" },
            { label: "Easy", value: "easy" },
            { label: "Normal", value: "normal" },
            { label: "Hard", value: "hard" }
        ]

    },
    {
        key: "enable-command-block",
        type: 'toggle',
        label: "Enable Command Blocks",
        description: ""
    },
    {
        key : "enable-jmx-monitoring",
        type: 'toggle',
        label: "Enable JMX Monitoring",
        description: "Exposes an MBean with the Object name net.minecraft.server:type=Server and two attributes averageTickTime and tickTimes exposing the tick times in milliseconds."
    },
    {
        key : "enable-rcon",
        type: 'toggle',
        label: "Enable RCON",
        description: ""
    },
    {
        key : "enable-status",
        type: 'toggle',
        label: "Enable Status",
        description: "Makes the server appear as \"online\" on the server list."
    },
    {
        key : "enable-query",
        type: 'toggle',
        label: "Enable GS4",
        description: "Enables GameSpy4 protocol server listener. Used to get information about server."
    },
    {
        key : "enforce-secure-profile",
        type: 'toggle',
        label: "Enforce Secure Profile",
        description: "When this option is enabled, players without a Mojang-signed public key will not be able to connect to the server."
    },
    {
        key : "enforce-whitelist",
        type: 'toggle',
        label: "Enforce Whitelist",
        description: "When this option is enabled, users who are not present on the whitelist get kicked from the server after the server reloads the whitelist file."
    },
    {
        key : "entity-broadcast-range-percentage",
        type: 'number',
        min: 10,
        max: 1000,
        label: "Entity Broadcast Range Percentage",
        description: "Controls how close entities need to be before being sent to clients."
    },   
    {
        key : "force-gamemode",
        type: 'toggle',
        label: "Force Gamemode",
        description: "Force players to join in the default game mode."
    },
    {
        key : "function-permission-level",
        type: 'select',
        label: "Function Permission Level",
        description: "Sets the default permission level for functions.",
        options: [
            { label: "Moderator", value: 1 },
            { label: "Gamemaster", value: 2 },
            { label: "Admin", value: 3 },
            { label: "Owner", value: 4 }
        ]
    },   
    {
        key: "gamemode",
        type: 'select', 
        label: "Gamemode", 
        description : "Defines the mode of gameplay.", 
        options: [
            { label: "Survival", value: "survival" },
            { label: "Creative", value: "creative" },
            { label: "Adventure", value: "adventure" },
            { label: "Spectator", value: "spectator" }
        ]
    },
    {
        key: "generate-structures",
        type: 'toggle',
        label: "Generate Structures",
        description: "Defines whether structures (such as villages) can be generated."
    },
    {
        key : "generator-settings",
        type: 'textarea',
        placeholder: '',
        label: "Generator Settings",
        description: "The settings used to customize world generation.",
    },   // JSON : https://minecraft.fandom.com/wiki/Java_Edition_level_format#generatorOptions_tag_format
    {
        key : "hardcore",
        type: 'toggle',
        label: "Hardcore Mode",
        description: "When this option is enabled, server difficulty is ignored and set to hard and players are set to spectator mode if they die."
    },
    {
        key : "hide-online-players",
        type: 'toggle',
        label: "Hide Online Players",
        description: "When this option is enabled, a player list is not sent on status requests."
    },
    {
        key : "initial-disabled-packs",
        type: 'textarea',
        placeholder: "pack1, pack2, pack3",
        label: "Initial Disable Packs",
        description: "List of datapacks to not be auto-enabled on world creation. ",
    }, //
    {
        key : "initial-enabled-packs", 
        type: 'textarea',
        placeholder: "pack1, pack2, pack3",
        label: "Initial Enable Packs",
        description: "List of datapacks to be auto-enabled on world creation. ",
    }, //
    {
        key : "level-name",
        type: "text",
        placeholder: "world",
        label: "Level Name",
        description: "This value is used as the world name and its folder name.",
    },
    {
        key : "level-seed",
        type: "text",
        placeholder: "",
        label: "Level Seed",
        description: "Sets a world seed for the player's world.",
    },
    {
        key : "level-type",
        type: 'select', 
        label: "Level Type", 
        description : "Determines the world preset that is generated. ", 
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
    }, //
    {
        key : "max-chained-neighbor-updates",
        type: 'number',
        label: "Max Chained Neighbor Updates",
        description: "Limiting the amount of consecutive neighbor updates before skipping additional ones. ",
    },   
    {
        key : "max-players",
        type: 'number',
        min: 0,
        max: 2**31-1 ,
        label: "Max Players",
        description: "Maximum number of players that can play on the server at the same time.",
    },   
    {
        key : "max-tick-time",
        type: 'number',
        min: -1,
        max: 2**63 -1,
        label: "Max Tick Time",
        description: "The maximum number of milliseconds a single tick may take before the server watchdog stops the server.",
    },   
    {
        key : "max-world-size",
        type: 'number',
        min: 1,
        max: 29999984,
        label: "Max World Size",
        description: "Maximum possible size in blocks, expressed as a radius.",
    },   
    {
        key : "motd",
        type: "textarea",
        placeholder: "A Minecraft Server ...",
        label: "MOTD",
        description: "This is the message that is displayed in the server list of the client, below the name.",
    },
    {
        key : "network-compression-threshold",
        type: 'number',
        label: "Network Compression Threshold",
        description: "Packets compression setting",
    },   
    {
        key : "online-mode",
        type: 'toggle',
        label: "Online Mode",
        description: "Server checks connecting players against Minecraft account database."
    },
    {
        key : "op-permission-level",
        type: 'select',
        label: "OPs Permission Level",
        description: " 	Sets the default permission level for ops.",
        options: [
            { label: "Moderator", value: 1 },
            { label: "Gamemaster", value: 2 },
            { label: "Admin", value: 3 },
            { label: "Owner", value: 4 }
        ]
    },   
    {
        key : "player-idle-timeout",
        type: 'number',
        label: "Idle Timeout",
        description: "Players are kicked from the server if they are idle for more than that many minutes. ",
    },   
    {
        key : "prevent-proxy-connections",
        type: 'toggle',
        label: "Prevent Proxy Connections",
        description: "If the ISP/AS from the server is different from Mojang Studios’ authentication server, the player gets kicked."
    },
    {
        key : "previews-chat",
        type: 'toggle',
        label: "Chat Previews",
        description: "When enabled, a server-controlled preview appears above the chat edit box, showing how the message will look when sent."
    },
    {
        key : "pvp",
        type: 'toggle',
        label: "PVP",
        description: "Player vs Player"
    },
    {
        key : "query.port",
        type: 'number',
        min: 1,
        max: 2**16-2,
        label: "Query Port",
        description: "Port for the query server",
    },   
    {
        key : "rate-limit",
        type: 'number',
        label: "Rate Limit",
        description: "Maximum amount of packets a user can send before getting kicked.",
    },   
    {
        key : "rcon.password",
        type: "text",
        placeholder: "",
        label: "RCON Password",
        description: "Remote console protocol password",
        
    },
    {
        key : "rcon.port",
        type: 'number',
        min: 1,
        max: 2**16-2,
        label: "RCON Port",
        description: "Remote console protocol port",
    },   
    {
        key : "resource-pack",
        type: "text",
        placeholder: "",
        label: "Resource Pack",
        description: "Optional URI to a resource pack. The player may choose to use it. ",
    },
    {
        key : "resource-pack-prompt",
        type: "textarea",
        placeholder: "",
        label: "Resource Pack Prompt",
        description: "Optional, adds a custom message to be shown on resource pack prompt when a resource pack is forced",
    },   
    {
        key : "resource-pack-sha1",
        type: "text",
        placeholder: "",
        label: "Resource Pack SHA1",
        description: "Optional SHA-1 digest of the resource pack, in lowercase hexadecimal. It is recommended to specify this, because it is used to verify the integrity of the resource pack. ",
    },
    {
        key : "require-resource-pack",
        type: "text",
        placeholder: "",
        label: "Force Resource Pack",
        description: "When this option is enabled, players will be prompted for a response and will be disconnected if they decline the required pack. ",
    },
    {
        key : "server-ip",
        type: "text",
        placeholder: "",
        label: "Server IP",
        description: "",
    },
    {
        key : "server-port",
        type: 'number',
        min: 1,
        max: 2**16-2,
        label: "Server Port",
        description: ""
    },   
    {
        key : "simulation-distance",
        type: 'number',
        min: 3,
        max: 32,
        label: "Simulation Distance",
        description: "Maximum distance from players that living entities may be located in order to be updated by the server (measured in chunks in each direction of the player)",
    },   
    {
        key : "snooper-enabled",
        type: 'toggle',
        label: "Enable Snooper",
        description: "Sets whether the server sends snoop data regularly to http://snoop.minecraft.net. "
    },
    {
        key : "spawn-animals",
        type: 'toggle',
        label: "Animals Spawn",
        description: "Determines if animals can spawn. "
    },
    {
        key : "spawn-monsters",
        type: 'toggle',
        label: "Monster Spawn",
        description: "Determines if monster can spawn. "
    },
    {
        key : "spawn-npcs",
        type: 'toggle',
        label: "NPC Spawn",
        description: "Determines if non-player character can spawn. "
    },
    {
        key : "spawn-protection",
        type: 'number',
        label: "Spawn Protection",
        description: "Determines the side length of the square spawn protection. If there are no ops set on the server, the spawn protection is disabled automatically as well. ",
    },   
    {
        key : "sync-chunk-writes",
        type: 'toggle',
        label: "Sync Chunk Writes",
        description: "Enables synchronous chunk writes."
    },
    {
        key : "text-filtering-config",
        type: "text",
        placeholder: "",
        label: "Text Filtering Config",
        description: "",
    }, // No info on wiki
    {
        key : "use-native-transport",
        type: 'toggle',
        label: "Native Transport",
        description: "Linux server performance improvements: optimized packet sending/receiving on Linux."
    },
    {
        key : "view-distance",
        type: 'number',
        min: 3,
        max: 32,
        label: "View Distance",
        description: "Sets the amount of world data the server sends the client (measured in chunks in each direction of the player).",
    },   
    {
        key: "white-list",
        type: 'toggle',
        label: "Whitelist",
        description: "Enables a whitelist on the server (users not on the whitelist cannot connect)."
    },
] 