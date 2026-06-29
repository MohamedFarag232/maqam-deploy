"use client";
import React, { createContext, useContext, useState } from "react";

interface User {
  name: string;
  nameAr: string;
  email: string;
  phone?: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthOpen: boolean;
  authMode: "signin" | "signup";
  openAuth: (mode?: "signin" | "signup") => void;
  closeAuth: () => void;
  signIn: (email: string, password: string) => void;
  signUp: (name: string, email: string, password: string) => void;
  signOut: () => void;
  isDashboardOpen: boolean;
  openDashboard: () => void;
  closeDashboard: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  const openAuth = (mode: "signin" | "signup" = "signin") => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const closeAuth = () => setIsAuthOpen(false);

  const signIn = (email: string, _password: string) => {
    setUser({
      name: "Ahmed Al-Rashidi",
      nameAr: "أحمد الراشدي",
      email,
      avatar: undefined,
    });
    setIsAuthOpen(false);
  };

  const signUp = (name: string, email: string, _password: string) => {
    setUser({
      name,
      nameAr: name,
      email,
      avatar: undefined,
    });
    setIsAuthOpen(false);
  };

  const signOut = () => {
    setUser(null);
    setIsDashboardOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthOpen,
        authMode,
        openAuth,
        closeAuth,
        signIn,
        signUp,
        signOut,
        isDashboardOpen,
        openDashboard: () => setIsDashboardOpen(true),
        closeDashboard: () => setIsDashboardOpen(false),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
