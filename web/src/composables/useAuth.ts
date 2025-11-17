import { authAPI } from "@/services/api/authAPI";
import { ref } from "vue";

const token = ref<string | null>(localStorage.getItem('accessToken'));

export const useAuth = () : {
    login : (username: string, password: string) => Promise<void>
    logout : () => void
} => {
    const login = async (username: string, password: string): Promise<void> => {
        try {
            const response = await authAPI.login(username, password)

            localStorage.setItem("accessToken", response.accessToken)
            localStorage.setItem("refreshToken", response.refreshToken)
            localStorage.setItem("username", response.username)
            localStorage.setItem("userRole", response.role)
            token.value = response.token;
        } catch (e : any) {
            throw new Error(e.message || 'Login failed');
        }
    };

    const logout = (): void => {
        token.value = null;
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('username');
        localStorage.removeItem('userRole');
    }

    return {
        login,
        logout
    }
};