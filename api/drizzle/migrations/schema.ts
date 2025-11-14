import { sqliteTable, AnySQLiteColumn, uniqueIndex, integer, text, foreignKey } from "drizzle-orm/sqlite-core"
  import { sql } from "drizzle-orm"

export const users = sqliteTable("users", {
	id: integer().primaryKey({ autoIncrement: true }).notNull(),
	username: text().notNull(),
	passwordHash: text("password_hash").notNull(),
	role: text().default("admin").notNull(),
	firstConnection: integer("first_connection").default(true),
},
(table) => [
	uniqueIndex("users_username_unique").on(table.username),
]);

export const refreshToken = sqliteTable("refresh_token", {
	id: integer().primaryKey({ autoIncrement: true }).notNull(),
	userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" } ),
	token: text().notNull(),
});

