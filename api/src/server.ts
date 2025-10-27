import express from "express";
import http from "http";
import cors from "cors";
import config from "./config/config";
import logger from "./config/logger";
import { Server } from "socket.io";
import { WebSocketManager } from "./services/web_socket";

import { createGameRouter } from "./router/game";

import { RconManager } from "./services/rcon_manager";
import { ServerProcessManager } from "./services/server_process_manager";
import { GameService } from "./services/game_service";
import { MinecraftServer } from "./services/minecraft_server";
import { createServerRouter } from "./router/server";
import { PlayerService } from "./services/player_service";
import { createPlayerRouter } from "./router/player";
import { ConfigService } from "./services/config_service";
import { createConfigRouter } from "./router/config";

logger.info("Starting service ...")

const rconManager = new RconManager();
const serverProcessManager = new ServerProcessManager();
const gameService = new GameService(rconManager);
const mcServer = new MinecraftServer(
    serverProcessManager,
    rconManager,
    gameService,
    config.minecraft.serverPath,
    config.minecraft.jarFile
);
const playerService = new PlayerService(config.minecraft.serverPath, rconManager);
const configService = new ConfigService(config.minecraft.serverPath); 

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors : {
        origin : "*",
    }
})

app.use(cors());
app.use(express.json());

app.use("/server", createServerRouter(mcServer));
app.use("/game", createGameRouter(gameService));
app.use("/players", createPlayerRouter(playerService));
app.use("/config", createConfigRouter(configService))

new WebSocketManager(io, mcServer, serverProcessManager);

server.listen(config.port, () => {
    logger.info(`Service started. API and WebSocket listening on port ${config.port}`);
});