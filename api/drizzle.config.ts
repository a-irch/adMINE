import { defineConfig } from "drizzle-kit";
import config from "./src/config/config";

export default defineConfig({
    schema: "./src/db/schema.ts",
    out: "./drizzle/migrations",
    dialect: "sqlite",
    dbCredentials: {
        url:  `${config.admine.homeFolder}/${config.admine.dbFile}`,
    },
});