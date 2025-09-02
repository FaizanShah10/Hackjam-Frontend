import React from "react";
import { Navigate } from "react-router-dom";
import { getToken, getRole } from "./simpleAuth";

export default function Guard({ children, roles }) {
  const token = getToken();
  if (!token) return <Navigate to="/sign-in" replace />;

  if (roles?.length) {
    const role = getRole();               // "user" | "creator" | "admin"
    if (!roles.includes(role)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }
  return children;
}
