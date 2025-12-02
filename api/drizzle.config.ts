import { defineConfig } from "drizzle-kit";
import config from "./src/config/config";
import { ADMINE } from "./src/config/constants";

export default defineConfig({
    schema: "./src/db/schema.ts",
    out: "./drizzle/migrations",
    dialect: "sqlite",
    dbCredentials: {
        url:  `${config.adMINE_root}/${ADMINE.DATABASE_FILE}`,
    },
});