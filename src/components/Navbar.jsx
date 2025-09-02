import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [hasToken, setHasToken] = useState(!!localStorage.getItem("auth_token"));

  // Update UI if token changes in another tab/window
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "auth_token") setHasToken(!!e.newValue);
    };
    window.addEventListener("storage", onStorage);
    // Also re-check on mount (in case something changed before)
    setHasToken(!!localStorage.getItem("auth_token"));
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    setHasToken(false);
    navigate("/"); // or wherever you want to land after logout
  };

  return (
    <nav className="w-full bg-[#CFE0F3] shadow-md py-4 px-8 flex justify-between items-center">
      <Link to="/" className="text-[#2F5E93] text-xl font-bold">PollFusion</Link>

      <div className="flex gap-6 text-[#2F5E93] font-medium">
        {/* add center links if you want */}
      </div>

      <div className="flex items-center gap-2">
        {hasToken ? (
          <>
            {/* Optional: show a dashboard link when logged in */}
            <Link
              to="/creator-dashboard"
              className="text-[#2F5E93] font-semibold inline-block cursor-pointer px-6 py-2 border-[1px] border-[#2F5E93] rounded-full hover:bg-[#2F5E93] transition-all duration-300 hover:text-white"
            >
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="bg-[#2F5E93] cursor-pointer text-white px-6 py-2 rounded-full shadow hover:bg-[#225187] transition-all duration-300"
              type="button"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/sign-in"
              className="text-[#2F5E93] font-semibold inline-block cursor-pointer px-6 py-2 border-[1px] border-[#2F5E93] rounded-full hover:bg-[#2F5E93] transition-all duration-300 hover:text-white"
            >
              Log in
            </Link>
            <Link
              to="/sign-up"
              className="bg-[#2F5E93] cursor-pointer text-white px-6 py-2 rounded-full shadow hover:bg-[#225187] transition-all duration-300"
            >
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
