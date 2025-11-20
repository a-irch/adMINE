import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";
import logger from "./config/logger";
import config from "./config/config";

import { WebSocketManager } from "./network/web_socket_manager";

import { MinecraftServer } from "./core/minecraft_server";

import { RconManager } from "./core/manager/rcon";
import { ServerProcessManager } from "./core/manager/server_process";

import { GameService } from "./core/services/game";
import { PlayerService } from "./core/services/player";
import { ConfigService } from "./core/services/config";
import { ConsoleService } from "./core/services/console";
import { ServerMonitor } from "./core/services/monitor";

import { errorHandler } from "./network/middleware/error";
import { logHandler } from "./network/middleware/log";
import { verifyAuth } from "./network/middleware/auth";

import { createServerRouter } from "./network/routes/server";
import { createGameRouter } from "./network/routes/game";
import { createPlayerRouter } from "./network/routes/player";
import { createConfigRouter } from "./network/routes/config";
import { createAuthRouter } from "./network/routes/auth";
import { socketAuth } from "./network/socket/auth";
import { createUserRouter } from "./network/routes/user";
import { createInstanceRouter } from "./network/routes/instance";
import { InstanceManager } from "./core/manager/instance";
import { InstallerService } from "./core/services/installer";

logger.info("Starting adMINE backend service...");

const rconManager = new RconManager();
const processManager = new ServerProcessManager();
const consoleService = new ConsoleService();

processManager.on("console-output", (line: string) => {
    consoleService.handleOutput(line);
});

const gameService = new GameService(rconManager);
const playerService = new PlayerService(config.minecraft.serverPath, rconManager);
const configService = new ConfigService(config.minecraft.serverPath);
const serverMonitor = new ServerMonitor(processManager)

const mcServer = new MinecraftServer(processManager, rconManager, configService)
const instanceManager = new InstanceManager(mcServer);
const installerService = new InstallerService();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

app.use(logHandler)

app.use("/auth", createAuthRouter());

app.use(verifyAuth)

app.use("/server", createServerRouter(mcServer));
app.use("/game", createGameRouter(gameService));
app.use("/players", createPlayerRouter(playerService));
app.use("/config", createConfigRouter(configService));
app.use("/user", createUserRouter());
app.use("/instance", createInstanceRouter(instanceManager, installerService))

app.use(errorHandler)

const io = new Server(server, {
    cors : {
        origin : "*",
    }
})

io.use(socketAuth);

new WebSocketManager(io, mcServer, serverMonitor, consoleService, gameService, installerService);

server.listen(config.port, () => {
    logger.info(`Service started. API and WebSocket listening on port ${config.port}`);
});