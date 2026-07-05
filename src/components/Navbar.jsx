import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing", badge: "Coming Soon" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [hasToken, setHasToken] = useState(!!localStorage.getItem("auth_token"));
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "auth_token") setHasToken(!!e.newValue);
    };
    window.addEventListener("storage", onStorage);
    setHasToken(!!localStorage.getItem("auth_token"));
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    setHasToken(false);
    navigate("/");
  };

  const scrollToJoin = () => {
    setMobileOpen(false);
    document.getElementById("join-poll")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => document.getElementById("poll-code-input")?.focus(), 400);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:px-6">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-[1400px] items-center justify-between rounded-2xl border border-white/60 bg-white/70 px-4 py-3 shadow-lg shadow-blue-900/5 backdrop-blur-xl md:px-6"
      >
        <Link
          to="/"
          className="text-lg font-bold tracking-tight text-[#0F172A] md:text-xl"
        >
          Poll<span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">Fusion</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map(({ label, href, badge }) => (
            <a
              key={label}
              href={href}
              className="group relative text-sm font-medium text-slate-600 transition-colors hover:text-[#0F172A]"
            >
              {label}
              {badge && (
                <span className="ml-1.5 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  {badge}
                </span>
              )}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {hasToken ? (
            <>
              <Link
                to="/creator-dashboard"
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                type="button"
                className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={scrollToJoin}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Join with Code
              </button>
              <Link
                to="/sign-in"
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Login
              </Link>
              <Link
                to="/sign-up"
                className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
          className="rounded-xl p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1400px] rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map(({ label, href, badge }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                {label}
                {badge && (
                  <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-500">
                    {badge}
                  </span>
                )}
              </a>
            ))}
            <hr className="my-2 border-slate-200" />
            {!hasToken && (
              <>
                <button
                  type="button"
                  onClick={scrollToJoin}
                  className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Join with Code
                </button>
                <Link
                  to="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Login
                </Link>
                <Link
                  to="/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="mt-1 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </Link>
              </>
            )}
            {hasToken && (
              <>
                <Link
                  to="/creator-dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => { setMobileOpen(false); handleLogout(); }}
                  className="mt-1 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-3 text-sm font-semibold text-white"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
