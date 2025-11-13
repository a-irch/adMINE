import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
    id : integer("id").primaryKey({autoIncrement : true}),
    username : text("username").notNull().unique(),
    passwordHash : text("password_hash").notNull(),
    role : text("role").default("admin").notNull(),
    firstConnection: integer("first_connection", {mode: "boolean"}).default(true)
})