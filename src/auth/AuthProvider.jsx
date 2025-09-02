
import React, { createContext, useContext, useEffect, useState } from "react";
import { api, setAuthToken } from "../lib/api"; // <- change path if needed

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [booted, setBooted] = useState(false);


  const signin = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    // Expect: { token, user: { id, name, email, role } }
    setAuthToken(data.token);
    setUser(data.user ?? null);
    return data;
  };

  const signup = async ({ name, email, password }) => {
  const { data } = await api.post("/auth/signup", { name, email, password });
  // Expect: { token, user: { id, name, email, role } }
  setAuthToken(data.token);
  setUser(data.user ?? null);
  // OPTIONAL: if you also use simple guard elsewhere:
  localStorage.setItem("auth_role", data.user?.role || "user");
  return data;
};


  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      setBooted(true);
      return;
    }
    api
      .get("/auth/me")
      .then((res) => setUser(res.data.user ?? null))
      .catch(() => {
        // token invalid/expired
        setAuthToken(null);
        setUser(null);
      })
      .finally(() => setBooted(true));
  }, []);

  // Handy role helpers (optional)
  const role = user?.role ?? null;
  const isAdmin = role === "admin";
  const isCreator = role === "creator";
  const hasRole = (...allowed) => (role ? allowed.includes(role) : false);

  const value = {
    user,
    role,
    isAdmin,
    isCreator,
    hasRole,
    booted,
    signin,
    signup,
    // signout,
    setUser,
  };

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

// Safer hook: throws if used outside provider
export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>.");
  return ctx;
}
