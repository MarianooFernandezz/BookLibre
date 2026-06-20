import axios from "axios";
import { API_URL, TOKEN_KEY, REFRESH_TOKEN_KEY } from "./Config";
import type { LoginResponse } from "Dto/LoginDTO";

export const AuthService = {
    login: async (data: { email: string; password: string }): Promise<LoginResponse> => {
        try {
            const response = await axios.post(`${API_URL}/user/login`, data);

            const { id, token, refreshToken } = response.data;

            // guardamos tokens usando localstorage
            localStorage.setItem(TOKEN_KEY, token);
            localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
            localStorage.setItem("userId", id);

            return response.data;
        } catch (error) {
            console.error("Login error:", error);
                 throw error; 
        }
    },
    refreshToken: async () => {
        const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

        if (!refreshToken) throw new Error("No refresh token");

        const response = await axios.post(`${API_URL}/user/refresh`, {
            refreshToken,
        });

        const newToken = response.data.token;

        localStorage.setItem(TOKEN_KEY, newToken);

        return newToken;
    },

    register: async (user: { fullName: string; email: string; password: string; passConfirm: string }) => {
        try {
            const response = await axios.post(`${API_URL}/user/register`, user);

            if (response.status === 200 || response.status === 201) {
                return { success: true };
            }
            return { success: false, response: response.data?.response || "Error desconocido" };
        } catch (error: any) {
            console.error("Register error:", error);
            return { success: false, response: error.response?.data?.message || "Error en el registro" };
        }
    },
    
    logout: () => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
        localStorage.removeItem("userId");
    }
};
