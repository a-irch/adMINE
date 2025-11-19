import { relations } from "drizzle-orm/relations";
import { users, refreshToken } from "./schema";

export const refreshTokenRelations = relations(refreshToken, ({one}) => ({
	user: one(users, {
		fields: [refreshToken.userId],
		references: [users.id]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	refreshTokens: many(refreshToken),
}));