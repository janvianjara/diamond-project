import { createContext, useEffect, useState, useCallback } from "react";
import api from "../services/api";
import type { User } from "../utils/types";

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

function parseUserFromToken(token: string): User | null {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return {
      id: payload.sub ?? payload.id,
      email: payload.email ?? "",
      role: payload.role ?? "USER",
    };
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    const parsed = parseUserFromToken(token);
    if (parsed) setUser(parsed);
    else localStorage.removeItem("token");
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<User> => {
    const res = await api.post<{ token: string; user?: User }>("/auth/login", {
      email,
      password,
    });
    const token = res.data.token;
    localStorage.setItem("token", token);
    const userFromRes = res.data.user ?? parseUserFromToken(token);
    if (!userFromRes) throw new Error("Invalid login response");
    setUser(userFromRes);
    return userFromRes;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
