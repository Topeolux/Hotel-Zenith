import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { User } from '../types';
import * as api from '../services/api';

interface AuthContextType {
    user: User | null;
    login: (username: string, password: string) => Promise<boolean>;
    logout: () => void;
    changePassword: (newPassword: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    const login = useCallback(async (username: string, password: string): Promise<boolean> => {
        try {
            const loggedInUser = await api.loginUser(username, password);
            if (loggedInUser) {
                setUser(loggedInUser);
                return true;
            }
            return false;
        } catch (error) {
            console.error("Login failed:", error);
            return false;
        }
    }, []);

    const logout = useCallback(() => {
        setUser(null);
    }, []);

    const changePassword = useCallback(async (newPassword: string): Promise<boolean> => {
        if (!user) {
            console.error("No user logged in to change password for.");
            return false;
        }
        try {
            await api.changePassword(user.username, newPassword);
            return true;
        } catch (error) {
            console.error("Failed to change password:", error);
            return false;
        }
    }, [user]);


    return (
        <AuthContext.Provider value={{ user, login, logout, changePassword }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};