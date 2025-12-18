import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

// Helper to get cookie value by name
const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
};

// Helper to set cookie
const setCookie = (name, value, days = 7) => {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/`;
};

// Helper to delete cookie
const deleteCookie = (name) => {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // middleware-like check on mount
        const storedUser = getCookie('user');
        if (storedUser) {
            try {
                const parsed = JSON.parse(decodeURIComponent(storedUser));
                setUser(parsed);
            } catch (e) {
                console.error("Failed to parse user cookie", e);
                deleteCookie('user');
            }
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Dummy validation
        if (email && password.length >= 6) {
            const newUser = { email, name: email.split('@')[0] };
            setUser(newUser);
            // Store user in cookie
            try {
                setCookie('user', encodeURIComponent(JSON.stringify(newUser)));
            } catch (e) {
                console.error("Error setting cookie:", e);
            }
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        deleteCookie('user');
    };

    const signup = (email, password) => {
        // Dummy signup -> login
        return login(email, password);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, signup, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
