"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from "react";

type User = {
    id: string;
    name: string;
    email: string;
    role: string;
} | null;

type AuthContextType = {
    user: User;
};

const AuthContext = createContext<AuthContextType>({ user: null });

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User>(null);

    useEffect(() => {
        const c = document.cookie
            .split("; ")
            .find((c) => c.startsWith("user="));
        if (c) {
            try {
                setUser(
                    JSON.parse(decodeURIComponent(c.split("=")[1]))
                );
            } catch {}
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}