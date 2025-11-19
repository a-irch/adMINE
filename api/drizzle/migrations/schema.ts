import { sqliteTable, AnySQLiteColumn, foreignKey, integer, text, uniqueIndex } from "drizzle-orm/sqlite-core"
  import { sql } from "drizzle-orm"

export const refreshToken = sqliteTable("refresh_token", {
	id: integer().primaryKey({ autoIncrement: true }).notNull(),
	userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" } ),
	token: text().notNull(),
});

export const users = sqliteTable("users", {
	id: integer().primaryKey({ autoIncrement: true }).notNull(),
	username: text().notNull(),
	passwordHash: text("password_hash").notNull(),
	role: text().default("operator").notNull(),
	changePassword: integer("change_password").default(true),
},
(table) => [
	uniqueIndex("users_username_unique").on(table.username),
]);

export const servers = sqliteTable("servers", {
	id: integer().primaryKey({ autoIncrement: true }).notNull(),
	name: text().notNull(),
	folder: text().notNull(),
	versio: text().notNull(),
	initRam: integer("init_ram").notNull(),
	maxRam: integer("max_ram").notNull(),
	createdAt: integer("created_at").default(sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`),
	passwordRcon: text("password_rcon").notNull(),
	status: text().default("DOWNLOADING").notNull(),
},
(table) => [
	uniqueIndex("servers_folder_unique").on(table.folder),
]);

