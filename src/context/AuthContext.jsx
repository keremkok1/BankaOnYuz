import { createContext, useState } from "react";

export const AuthContext = createContext();

const Users = [
    {
        username: "kerem",
        password: "1",
        balance: 0,
    },

    {
        username: "eren",
        password: "2",
        balance: 0,
    },
];

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [balance, setBalance] = useState(0);


    const login = (username, password) => {
        const found = Users.find(
            (u) => u.username === username && u.password === password
        );

        if (found) {
            setUser({ username: found.username });
            setBalance(found.balance);

            return true;
        }

        return false;
    };

    const logout = () => {
        setUser(null);
        setBalance(0);

    };

    return (
        <AuthContext.Provider
            value={{
                user,
                balance,
                setBalance,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
