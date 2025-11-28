import path from 'path';
import * as fs from "fs";
import config from '../src/config/config';
import { db } from '../src/db';
import { refreshToken, servers, users } from '../src/db/schema';
import Database from 'better-sqlite3';

const dbPath = path.join(config.admine.homeFolder, config.admine.dbFile);
const serversPath = path.join(config.admine.homeFolder, config.admine.serversFolder);
const sqlite = new Database(dbPath);

const cleanDev = async () => {
    console.log("Starting reset ...")

    if (fs.existsSync(serversPath)) {
        fs.rmSync(serversPath, { recursive: true, force: true });
        console.log("Servers folder deleted")
    }
    fs.mkdirSync(serversPath, { recursive: true });
    console.log("Empty servers folder created")

    try { 
        await db.delete(refreshToken).run();
        await db.delete(servers).run();
        await db.delete(users).run();

        sqlite.prepare("DELETE FROM sqlite_sequence WHERE name='users' OR name='servers'").run();
        console.log("Every tables deleted")
    } catch (e: any) {
      console.log("[ERROR] : ", e.message);
      process.exit(1);
    }
}

cleanDev();