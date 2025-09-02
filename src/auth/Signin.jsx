import React from "react";
import { useForm } from "react-hook-form";
import { FiMail, FiLock } from "react-icons/fi";
import { useNavigate, Link } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function Signin() {
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm({ mode: "onChange" }); // 👈 update isValid on change

  const onSubmit = async ({ email, password }) => {
    try {
      const res = await fetch(`${API_BASE}/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Signin failed");

      if (data?.token) localStorage.setItem("auth_token", data.token);
      localStorage.setItem("auth_role", data?.user?.role || "creator");

      nav("/creator-dashboard");
    } catch (err) {
      alert(err.message || "Signin failed");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#BFD6F1] via-[#9EC0EA] to-[#6EA2DD] flex items-center justify-center px-4">
      <div
        className="
          w-full max-w-md rounded-[28px]
          bg-[#CFE0F3]
          shadow-[0_18px_24px_rgba(0,0,0,0.20)]
          ring-1 ring-black/10
          px-8 py-20
        "
        style={{ backdropFilter: "blur(2px)" }}
      >
        <div className="text-center mb-8">
          <p className="text-xs tracking-widest text-slate-600">WELCOME</p>
          <h1 className="mt-1 text-2xl font-semibold text-[#2F5E93]">
            Sign in to your account
          </h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <div className="flex items-center gap-2 rounded-md border border-[#B9CBE4] bg-[#EEF3FA] px-3 py-2 focus-within:ring-2 text-sm focus-within:ring-[#2F5E93]">
              <FiMail className="text-slate-600 shrink-0" />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-transparent outline-none text-slate-700 placeholder-slate-500"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email",
                  },
                })}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center gap-2 rounded-md border border-[#B9CBE4] bg-[#EEF3FA] text-sm px-3 py-2 focus-within:ring-2 focus-within:ring-[#2F5E93]">
              <FiLock className="text-slate-600 shrink-0" />
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-transparent outline-none text-slate-700 placeholder-slate-500"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Min 6 characters" },
                })}
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!isValid || isSubmitting} // 👈 disable if invalid or submitting
            className={`mt-2 w-full rounded-md py-2.5 text-sm font-semibold shadow-lg transition-all duration-300 ${
              !isValid || isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#2F5E93] text-white hover:bg-[#225187] cursor-pointer"
            }`}
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-slate-700">
          Dont have an account?{" "}
          <Link to="/sign-up" className="underline font-semibold">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
