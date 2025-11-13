import { Request, Response, Router } from "express"
import { db } from "../../db";
import { users } from "../../db/schema";
import { generatePassword } from "../../util/password";
import { AUTH } from "../../config/constants";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import config from "../../config/config";

const SECRET = config.jwt_secret;

export const createAuthRouter = () => {
    const router = Router();

    router.get("/user", async (req: Request, res: Response) => {
        const data = await db.select().from(users).all();
        res.json(data)
    })

    router.post('/user', async (req : Request, res: Response) => {
        const { username } = req.body;

        if (!username) {
            return res.status(400).json({ error: "Username is required" });
        }

        const password = generatePassword(AUTH.RANDOM_PASSWORD_LENGTH);
        const passwordHash = await bcrypt.hash(password, 10);

        await db.insert(users).values({
            username, passwordHash
        }).run();

        res.status(201).json({ username, password });
    })

    router.post("/login", async (req : Request, res : Response) => {
        const {username, password} = req.body;

        if (!username || !password) {
            return res.status(400).json({error : "Username and password required"})
        }

        const user = await db.select().from(users).where(eq(users.username, username)).get();

        if (!user) {
            return res.status(401).json({message : "Username or password do not match"})
        }

        const match = await bcrypt.compare(password, user.passwordHash);

        if (!match) {
            return res.status(401).json({message : "Username or password do not match"})
        }

        const token = jwt.sign({ sub: user.id, username: user.username }, SECRET, { expiresIn: "1h" });
        res.json({ token });
    })

    router.post("/password", async (req: Request, res : Response) => {
        const { username, oldPassword, newPassword} = req.body;

        if (!username || !oldPassword || !newPassword) {
            return res.status(400).json({ message: "Missing fields" });
        }

        const user = await db.select().from(users).where(eq(users.username, username)).get();
        if (!user) return res.status(404).json({ message: "User not found" });

        const valid = await bcrypt.compare(oldPassword, user.passwordHash);
        if (!valid) return res.status(401).json({ message: "Invalid current password" });

        const newHash = await bcrypt.hash(newPassword, 10);
        await db
            .update(users)
            .set({
                passwordHash: newHash,
                firstConnection: false,
            })
            .where(eq(users.username, username))
            .run();

        res.status(200).json({ message: "Password updated successfully" });
    });


    return router;
}