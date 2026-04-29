import React, { createContext, useContext, useEffect, useState } from "react";
import { apiService } from "../services/api";
import { authStorage } from "../services/authStorage";

interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
  branchId?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = "auth_token";
const USER_KEY = "user_data";
const DEFAULT_BRANCH_ID = process.env.EXPO_PUBLIC_DEFAULT_BRANCH_ID ?? "";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const storedToken = await authStorage.getItem(TOKEN_KEY);
      const storedUser = await authStorage.getItem(USER_KEY);

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Error initializing auth:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await apiService.login({
        email,
        password,
      });

      const newToken = response?.accessToken || response?.token;

      if (newToken) {
        const userData = response.user ?? { email, id: email };

        await authStorage.setItem(TOKEN_KEY, newToken);
        await authStorage.setItem(USER_KEY, JSON.stringify(userData));

        setToken(newToken);
        setUser(userData);
      } else {
        throw new Error("Login failed - invalid response");
      }
    } catch (error) {
      throw error;
    }
  };

  const signup = async (email: string, password: string) => {
    try {
      const response = await apiService.signup({
        email,
        password,
        name: email.split("@")[0], // Simple name extraction from email
        branchId: DEFAULT_BRANCH_ID.toString(), // Placeholder branch ID, adjust as needed
      });

      // The API returns the user object directly on success
      if (response && response.id && response.email) {
        // For now, create a mock token since the API doesn't return one
        const mockToken = `mock_token_${Date.now()}`;
        const userData = response;

        await authStorage.setItem(TOKEN_KEY, mockToken);
        await authStorage.setItem(USER_KEY, JSON.stringify(userData));

        setToken(mockToken);
        setUser(userData);
      } else {
        throw new Error("Signup failed - invalid response");
      }
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authStorage.deleteItem(TOKEN_KEY);
      await authStorage.deleteItem(USER_KEY);
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const refreshToken = async () => {
    try {
      const response = await apiService.refreshToken();

      if (response && response.accessToken) {
        const newToken = response.accessToken;
        await authStorage.setItem(TOKEN_KEY, newToken);
        setToken(newToken);
      } else {
        // If refresh fails, logout
        await logout();
      }
    } catch (error) {
      console.error("Error refreshing token:", error);
      await logout();
    }
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    isAuthenticated: !!user && !!token,
    login,
    signup,
    logout,
    refreshToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
