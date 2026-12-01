import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check existing login when application starts
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

            api.get("/auth/profile")
                .then((response) => {
                    setUser(response.data.user);
                })
                .catch(() => {
                    localStorage.removeItem("token");
                    delete api.defaults.headers.common["Authorization"];
                })
                .finally(() => {
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, []);

    // Login
    const login = async (email, password) => {
        const response = await api.post("/auth/login", {
            email,
            password,
        });

        const { token, user } = response.data;

        localStorage.setItem("token", token);

        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        setUser(user);

        return response.data;
    };

    // Register
    const register = async (userData) => {
        const response = await api.post("/auth/register", userData);

        return response.data;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");

        delete api.defaults.headers.common["Authorization"];

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};