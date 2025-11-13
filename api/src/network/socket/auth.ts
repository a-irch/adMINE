import { Socket } from "socket.io";
import jwt from "jsonwebtoken";

export const socketAuth = (socket: Socket, next: (err?: any) => void) => {
    const token = socket.handshake.auth?.token;

    if (!token) return next(new Error("Missing token"));

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!);
        (socket as any).user = payload;
        next();
    } catch (err) {
        next(new Error("Invalid token"));
    }
};