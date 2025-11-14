import { Request, Response, Router } from "express"
import { db } from "../../db";
import { refreshToken as refreshTokenTable, users } from "../../db/schema";
import { generatePassword } from "../../util/password";
import { AUTH } from "../../config/constants";
import { and, eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import config from "../../config/config";

const SECRET = config.jwt_secret;
const REFRESH_SECRET = config.jwt_refresh_secret;

const generateAccessToken = (id : number, username : string, role : string) => {
    return jwt.sign({ id, username, role }, SECRET, { expiresIn: `${AUTH.ACCESS_TOKEN_DURATION_MINUTES}m` });
}

const generateRefreshToken = (id : number) => {
    return jwt.sign({ id }, REFRESH_SECRET, { expiresIn: `${AUTH.REFRESH_TOKEN_DURATION_DAYS}d` });
}

export const createAuthRouter = () => {
    const router = Router();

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

        const accessToken = generateAccessToken(user.id, user.username, user.role);
        const refreshToken = generateRefreshToken(user.id);

        db.insert(refreshTokenTable).values({
            userId : user.id,
            token : refreshToken
        }).run();

        res.json({ username : user.username, accessToken, refreshToken });
    })

    router.post("/refresh", async (req: Request, res: Response) => {
        const { refreshToken } = req.body;
        if (!refreshToken) return res.status(401).json({ message: "No refresh token" });

        let decoded : {id : number};

        try {
            decoded = jwt.verify(refreshToken, REFRESH_SECRET) as { id: number };
        } catch (err) {
            await db.delete(refreshTokenTable).where(eq(refreshTokenTable.token, refreshToken)).run();

            return res.status(403).json({ message: "Invalid or expired refresh token" });
        }

        const stored = await db
            .select()
            .from(refreshTokenTable)
            .where(and(eq(refreshTokenTable.token, refreshToken), eq(refreshTokenTable.userId, decoded.id)))
            .get();

        if (!stored) {
            return res.status(403).json({ message: "Refresh token not found" });
        }

        const user = db.select().from(users).where(eq(users.id, stored.userId!)).get();

        if (!user) {
            return res.status(403).json({ message: "User not found" });
        }

        const newAccessToken = generateAccessToken(user.id, user.username, user.role);

        res.json({ accessToken: newAccessToken });
    })

    /* router.get("/user", async (req: Request, res: Response) => {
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
    }); */


    return router;
}