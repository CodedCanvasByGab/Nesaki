import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("authUser");
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch (err) {
      console.warn("Failed to read authUser from localStorage:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = async (registrationData) => {
    const url = "/users/register";
    try {
      const payload = {
        username: registrationData.username,
        email: registrationData.email,
        password: registrationData.password,
      };

      const res = await api.post(url, payload);

      if (res.data.status === "success") {
        const userData = res.data;

        setUser(userData);
        localStorage.setItem("authUser", JSON.stringify(userData));
        localStorage.setItem("token", userData.token);

        return userData;
      }
      throw new Error(res.data.message || "Registration failed");
    } catch (error) {
      throw error;
    }
  };

  const login = async (loginData, isAdminLogin = false) => {
    const url = isAdminLogin ? "/users/admin/login" : "/users/login";
    try {
      const payload = isAdminLogin
        ? {
            admin_username: loginData.username,
            admin_password: loginData.password,
          }
        : { username: loginData.username, password: loginData.password };

      const res = await api.post(url, payload);

      if (res.data.status === "success") {
        const userData = res.data;
        setUser(userData);
        localStorage.setItem("authUser", JSON.stringify(userData));
        localStorage.setItem("token", userData.token);
        return userData;
      }
      throw new Error(res.data.message || "Login failed");
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem("authUser");
      localStorage.removeItem("token");
    } catch (err) {
      console.warn("Failed to remove authUser:", err);
    }
  };

  const value = {
    user,
    loading,
    login,
    logout,
    register,
    isAuthenticated: !!user,
    isAdmin: user?.isAdmin || false,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
