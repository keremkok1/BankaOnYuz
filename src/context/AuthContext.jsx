import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [balance, setBalance] = useState(0);

    const login = async (username, password) => {

        try {
            const response = await fetch("https://localhost:7233/api/User/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok)
                return false;

            const data = await response.json();
            setUser(data);
            setBalance(data.balance);
            return true;
        } catch {
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        setBalance(0);
    };

    return (
        <AuthContext.Provider value={{ user, balance, setBalance, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
