import { createContext, useContext, useState } from 'react';
import {
  getCurrentUser,
  loginUser,
  registerUser,
  logoutUser,
} from '../api/authStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => getCurrentUser());

    const login = (credentials) => {
        const loggedInUser = loginUser(credentials);
        setUser(loggedInUser);
    };

    const register = (userData) => {
        const newUser = registerUser(userData);
        setUser(newUser);
    };

    const logout = () => {
        logoutUser();
        setUser(null);
    };

    return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}