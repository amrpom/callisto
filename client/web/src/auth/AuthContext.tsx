import { createContext, useState, useEffect, type ReactNode, useContext } from "react";
import { apiFetch, setAccessToken, decodeAccessToken } from "../api/client";

interface AuthContextType {
    user: string | null; // email
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string) => Promise<void>;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<string | null>(null);
    const[loading, setLoading] = useState(true);


    useEffect(() => {
        async function tryRefresh() {
            const res = await apiFetch("/auth/refresh", { method: "POST"});
            if (res.ok) {
                const data = await res.json();
                setAccessToken(data.accessToken);
                const claims = decodeAccessToken(data.accessToken);
                setUser(claims.email);
            }
            setLoading(false);
        }
        tryRefresh();
    }, []);

    async function login(email: string, password: string) {
        const res = await apiFetch("/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password})
        });
        if (!res.ok) throw new Error("Invalid email or password.");

        const data = await res.json();
        setAccessToken(data.accessToken);
        const claims = decodeAccessToken(data.accessToken);
        setUser(claims.email);
    }

    async function register(email: string, password: string) {
        const res = await apiFetch("/auth/register", {
            method: "POST",
            body: JSON.stringify({ email, password })
        });
        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.message ?? "Registration failed.");
        }

        await login(email, password);
    }

    async function logout() {
        apiFetch("/auth/logout", { method: "POST"});
        setAccessToken(null);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used inside AuthProvider.");
    return context;
}