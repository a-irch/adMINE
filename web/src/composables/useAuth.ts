import { authAPI } from "@/services/api/authAPI";
import { ref, type Ref } from "vue";

const token = ref<string | null>(localStorage.getItem('token'));

export const useAuth = () : {
    login : (username: string, password: string) => Promise<void>
    logout : () => void
} => {
    const login = async (username: string, password: string): Promise<void> => {
        try {
            const response = await authAPI.login(username, password)

            localStorage.setItem("token", response.token)
            localStorage.setItem("username", username)
            token.value = response.token;
        } catch (e : any) {
            throw new Error(e.message || 'Login failed');
        }
    };

    const logout = (): void => {
        token.value = null;
        localStorage.removeItem('token');
        localStorage.removeItem('username');
    }

    return {
        login,
        logout
    }
};