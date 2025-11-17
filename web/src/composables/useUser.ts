import { userAPI } from "@/services/api/userAPI"
import type { User } from "@admine/shared/types/user";

export const useUser = (add: (toast: Partial<Toast>) => Toast) : {
    getUsers : () => Promise<User[]>
    addUser : (username : string, role : string) => Promise<string>
    deleteUser : (userId : number) => Promise<void>
    changeRole : (username : string, role : string) => Promise<void>
    resetPassword : (userId : number) => Promise<string>
} => {
    const getUsers = async () => {
        return await userAPI.getUsers();
    }

    const addUser = async (username : string, role : string) => {
        try {
            const response = await userAPI.addUser(username, role)
            add({
                title: `${username} successfully added`,
                icon: 'i-lucide-circle-check',
                color: "success"
            })

            return response.password;
        } catch (error) {
            add({
                title: 'Error while adding new user',
                icon: 'i-lucide-circle-x',
                color: "error"
            })
            return "";
        }
    }

    const deleteUser = async (userId: number) => {
        try {
            await userAPI.deleteUser(userId)
            add({
                title: 'User successfully removed',
                icon: 'i-lucide-circle-check',
                color: "success"
            })
        } catch (error) {
            add({
                title: 'Error while removing user',
                icon: 'i-lucide-circle-x',
                color: "error"
            })
        }
    }

    const changeRole = async (username: string, role : string) => {
        try {
            await userAPI.changeRole(username, role);
            add({
                title: 'User role successfully updated',
                icon: 'i-lucide-circle-check',
                color: "success"
            })
        } catch (error) {
            add({
                title: 'Error while updating user role',
                icon: 'i-lucide-circle-x',
                color: "error"
            })
        }
    }

    const resetPassword = async (userId: number) : Promise<string> => {
        try {
            const response = await userAPI.resetPassword(userId)
            add({
                title: 'User password successfully reset',
                icon: 'i-lucide-circle-check',
                color: "success"
            })

            return response.newPassword;
        } catch (error) {
            add({
                title: 'Error while resetting user password ',
                icon: 'i-lucide-circle-x',
                color: "error"
            })
            return "";
        }
    }

    return {
        getUsers,
        addUser,
        deleteUser,
        changeRole,
        resetPassword
    }
}