import Database from "better-sqlite3";
import config from "../config/config";
import * as schema from "./schema"
import { drizzle } from "drizzle-orm/better-sqlite3";

const sqlite = new Database(`${config.admine.homeFolder}/${config.admine.dbFile}`);
export const db = drizzle(sqlite, { schema })
