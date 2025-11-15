import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
    id : integer("id").primaryKey({autoIncrement : true}),
    username : text("username").notNull().unique(),
    passwordHash : text("password_hash").notNull(),
    role : text("role").default("operator").notNull(),
    changePassword: integer("change_password", {mode: "boolean"}).default(true)
})

export const refreshToken = sqliteTable("refresh_token", {
    id : integer("id").primaryKey({autoIncrement : true}),
    userId : integer("user_id").references(() => users.id, {onDelete: 'cascade'}).notNull(),
    token : text("token").notNull()
})