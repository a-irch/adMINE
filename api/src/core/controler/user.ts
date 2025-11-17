import { db } from "../../db";
import { refreshToken, users } from "../../db/schema";
import { generatePassword } from "../../util/password";
import { AUTH } from "../../config/constants";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";

export class UserController {

    constructor() {}

    public async getUsers() {
        const data = await db.select({
            id: users.id,
            username : users.username,
            role : users.role
        }).from(users).all();
        return data;
    }

    public async addUser(username : string, role : string) {
        const password = generatePassword(AUTH.RANDOM_PASSWORD_LENGTH);
        const passwordHash = await this.hashPassword(password);

        await db.insert(users).values({
            username, passwordHash, role
        }).run();

        return { username, password };
    }

    public async removeUser(userId : number) {
        return await db.delete(users).where(eq(users.id, userId)).run()
    }

    public async updateRole(username : string, newRole : string) {
        return await db.update(users).set({role : newRole}).where(eq(users.username, username)).run();
    }

    public async changePassword(username : string, oldPassword: string, newPassword: string) {
        try {
            const user = await db.select().from(users).where(eq(users.username, username)).get();
            if (!user) throw new Error("invalid user")
            const valid = await bcrypt.compare(oldPassword, user.passwordHash);
            if (!valid) throw new Error("invalid password")

            const hashPassword = await this.hashPassword(newPassword);

            return await db
            .update(users)
            .set({
                passwordHash: hashPassword,
                changePassword: false,
            })
            .where(eq(users.username, username))
            .run();
        } catch (e) {
            throw new Error("Error while changing password")
        }
    }

    public async resetPassword(userId : number) {
        const newPassword = generatePassword(AUTH.RANDOM_PASSWORD_LENGTH);
        const newPasswordHash = await this.hashPassword(newPassword);

        await db.delete(refreshToken).where(eq(refreshToken.userId, userId)).run()

        const response = await db.update(users).set({
            passwordHash : newPasswordHash,
            changePassword : true
        }).where(eq(users.id, userId)).run();

        return { newPassword }
    }

    private async hashPassword(password: string) {
        return await bcrypt.hash(password, 10);
    }
}