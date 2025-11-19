import { authAPI } from "@/services/api/authAPI";
import { ref } from "vue";

const token = ref<string | null>(localStorage.getItem('accessToken'));

const storeUserData = (username : string, role : string, accessToken : string, refreshToken : string) => {
    if (!username || !role || !accessToken || !refreshToken) {
        throw new Error("Something went wrong please try again.")
    }
    localStorage.setItem("accessToken", accessToken)
    localStorage.setItem("refreshToken", refreshToken)
    localStorage.setItem("username", username)
    localStorage.setItem("userRole", role)
}

export const useAuth = () : {
    login : (username: string, password: string) => Promise<string | void>
    changePassword : (username : string, oldPassword : string, newPassword : string) => Promise<boolean | void>
    logout : () => void
} => {
    const login = async (username: string, password: string): Promise<string |void> => {
        try {
            const response = await authAPI.login(username, password)

            storeUserData(response.username, response.role, response.accessToken, response.refreshToken)
            token.value = response.token;
        } catch (e : any) {

            if (e.message.includes("PASSWORD_CHANGE_REQUIRED")){
                return "PASSWORD_CHANGE_REQUIRED";
            }

            throw new Error(e.message || 'Login failed');
        }
    };

    const changePassword = async (username : string, oldPassword : string, newPassword : string) => {
        try {
            const response = await authAPI.ChangePassword(username, oldPassword, newPassword);

            storeUserData(response.username, response.role, response.accessToken, response.refreshToken)
            token.value = response.token;

            return true
        } catch (e: any) {
            throw new Error(e.message || 'Password change failed');
        }
    }

    const logout = (): void => {
        token.value = null;
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('username');
        localStorage.removeItem('userRole');
    }

    return {
        login,
        logout, 
        changePassword
    }
};