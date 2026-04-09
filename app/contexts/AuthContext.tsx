import React, { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { apiService } from "../services/api";

interface User {
  id: string;
  email: string;
  // Add other user properties as needed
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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const storedToken = await SecureStore.getItemAsync(TOKEN_KEY);
      const storedUser = await SecureStore.getItemAsync(USER_KEY);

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

      // The API returns { accessToken: string } directly
      if (response && response.accessToken) {
        const newToken = response.accessToken;
        // For now, create a mock user object since login doesn't return user data
        const userData = { email, id: "user_id" }; // You might want to decode JWT or make another API call

        await SecureStore.setItemAsync(TOKEN_KEY, newToken);
        await SecureStore.setItemAsync(USER_KEY, JSON.stringify(userData));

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
        branchId: "efe2376c-36b1-4167-931c-da0449c58cb0", // Placeholder branch ID, adjust as needed
      });

      // The API returns the user object directly on success
      if (response && response.id && response.email) {
        // For now, create a mock token since the API doesn't return one
        const mockToken = `mock_token_${Date.now()}`;
        const userData = response;

        await SecureStore.setItemAsync(TOKEN_KEY, mockToken);
        await SecureStore.setItemAsync(USER_KEY, JSON.stringify(userData));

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
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      await SecureStore.deleteItemAsync(USER_KEY);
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
        await SecureStore.setItemAsync(TOKEN_KEY, newToken);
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
