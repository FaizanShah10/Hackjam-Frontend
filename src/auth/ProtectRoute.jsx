// src/auth/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export default function ProtectedRoute({ children }) {
  const { user, booted } = useAuth();
  if (!booted) return null; // or a spinner
  return user ? children : <Navigate to="/signin" replace />;
}
