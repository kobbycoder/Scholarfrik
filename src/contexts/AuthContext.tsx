"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  program: string;
  university: string;
  location: string;
  year: string;
  profilePicture?: string;
  isVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: Partial<User> & { password: string }) => Promise<void>;
  logout: () => void;
  verifyEmail: (token: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check localStorage for existing session
        const storedUser = localStorage.getItem("scholarfrik_user");
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
        }
      } catch (error) {
        console.error("Error checking authentication:", error);
        localStorage.removeItem("scholarfrik_user");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      console.log("Logging in with:", email, password);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock user data for demo
      const mockUser: User = {
        id: "1",
        firstName: "John",
        lastName: "Doe",
        email: email,
        program: "Computer Science",
        university: "University of Cape Town",
        location: "Cape Town, South Africa",
        year: "3rd Year",
        isVerified: true,
      };

      setUser(mockUser);
      localStorage.setItem("scholarfrik_user", JSON.stringify(mockUser));
    } catch (error) {
      console.error("Login error:", error);
      throw new Error("Failed to login");
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: Partial<User> & { password: string }) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      console.log("Signing up with:", userData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // For now, just redirect to verification page
      // In real implementation, this would create the user and send verification email
    } catch (error) {
      console.error("Signup error:", error);
      throw new Error("Failed to create account");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("scholarfrik_user");
  };

  const verifyEmail = async (token: string) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      console.log("Verifying email with token:", token);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // In real implementation, this would verify the token and activate the account
    } catch (error) {
      console.error("Email verification error:", error);
      throw new Error("Failed to verify email");
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    verifyEmail,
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
