import { Request, Response, Router } from "express";
import { UserController } from "../../core/controler/user"

export const createUserRouter = () => {
    const userController = new UserController();
    const router = Router();

    router.get("/", async (req : Request, res : Response) => {
        const users = await userController.getUsers();

        res.status(200).json(users);
    });

    router.post("/", async (req : Request, res : Response) => {
        const { username } = req.body;
        const response = await userController.addUser(username);

        res.status(200).json(response);
    });

    router.delete("/", async (req : Request, res : Response) => {
        const { id } = req.body;
        if (!id) return res.status(400).json({message : "Missing field 'id'"})
        const response = await userController.removeUser(id);
        // ADD ROLE VERIFICATION 
        res.status(200).json({message : "User successfully deleted"});
    });

    router.post("/password-reset", async (req : Request, res : Response) => {
        const { id } = req.body;
        if (!id) return res.status(400).json({message : "Missing field 'id'"})
        const response = await userController.resetPassword(id);
        // ADD ROLE VERIFICATION 
        res.status(200).json(response);
    });

    router.post("/password-change", async (req: Request, res : Response) => {
        const { username, oldPassword, newPassword } = req.body;
        if (!username || !oldPassword || !newPassword) {
            return res.status(400).json({ message: "Missing fields" });
        }
        const response = await userController.changePassword(username, oldPassword, newPassword);

        res.status(200).json({message : "Password successfully changed"});
    })

    return router;
}