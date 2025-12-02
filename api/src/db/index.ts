import Database from "better-sqlite3";
import config from "../config/config";
import * as schema from "./schema"
import { drizzle } from "drizzle-orm/better-sqlite3";
import { ADMINE } from "../config/constants";

const sqlite = new Database(`${config.adMINE_root}/${ADMINE.DATABASE_FILE}`);
export const db = drizzle(sqlite, { schema })
