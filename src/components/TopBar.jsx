import React from "react";
import { getToken } from "../auth/simpleAuth";
import { useNavigate } from "react-router-dom";

export default function Topbar({ title }){

  const navigate = useNavigate()


  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/")
  }


  return (
    <header className="sticky top-0 z-10 bg-[var(--bg)]/70 backdrop-blur border-b border-[var(--border)]">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        <h1 className="text-lg md:text-xl font-semibold">{title}</h1>
        <div className="flex items-center gap-3">
          <span className="badge">Creator</span>
          <button onClick={handleLogout} className="btn-primary">
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
