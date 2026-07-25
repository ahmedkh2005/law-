"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export type UserRole = "client" | "lawyer" | "admin";

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  phone?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, role: UserRole, fullName: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem("auth_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse auth user", e);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, role: UserRole, fullName: string): Promise<boolean> => {
    setLoading(true);
    // Secure simulated login with LocalStorage.
    // If Supabase keys are provided in .env, we can switch to Supabase Auth client.
    const profile: UserProfile = {
      id: "usr-" + Math.random().toString(36).substring(2, 10),
      email,
      full_name: fullName,
      role,
      phone: "+1 555-019-2834"
    };

    localStorage.setItem("auth_user", JSON.stringify(profile));
    setUser(profile);
    setLoading(false);
    return true;
  };

  const logout = async () => {
    setLoading(true);
    localStorage.removeItem("auth_user");
    setUser(null);
    setLoading(false);
    router.push("/");
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
