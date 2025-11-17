import { Request, Response, Router } from "express";
import { UserController } from "../../core/controler/user"
import { requireRole } from "../middleware/role";
import { ROLES } from '@admine/shared/types/user'

export const createUserRouter = () => {
    const userController = new UserController();
    const router = Router();

    router.get("/", requireRole(ROLES.ADMIN), async (req : Request, res : Response) => {
        const users = await userController.getUsers();

        res.status(200).json(users);
    });

    router.post("/", requireRole(ROLES.ADMIN), async (req : Request, res : Response) => {
        const { username, role } = req.body;
        if (!username || !role) return res.status(400).json({message : "Missing fields"})
        const response = await userController.addUser(username, role);

        res.status(200).json(response);
    });

    router.delete("/", requireRole(ROLES.ADMIN), async (req : Request, res : Response) => {
        const { id } = req.body;
        if (!id) return res.status(400).json({message : "Missing field 'id'"})
        const response = await userController.removeUser(id);

        res.status(200).json({message : "User successfully deleted"});
    });

    router.put("/role", requireRole(ROLES.ADMIN), async (req : Request, res: Response) => {
        const {username, newRole} = req.body
        if (!newRole || !username) {
            return res.status(400).json({ message: "Missing fields" });
        }
        const response = await userController.updateRole(username, newRole)

        res.status(200).json({message : "Role successfully updated"})
    })

    router.post("/password-reset", requireRole(ROLES.ADMIN), async (req : Request, res : Response) => {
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