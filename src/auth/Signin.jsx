import { ArrowRight } from "lucide-react";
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
  } = useForm({ mode: "onChange" }); 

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
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 py-10">
        

        <div className="mx-auto w-full max-w-xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-2xl">
            <p className="text-sm font-medium text-blue-600">Welcome Back 👋</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Signin to your account</h2>
            <p className="mt-3 text-slate-600">
              Join PollFusion and start engaging your audience in minutes.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
              

              <div>
                <label className="mb-2 block text-sm font-medium">Email</label>
                <input {...register("email",{required:"Email is required"})}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                  placeholder="john@example.com"/>
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Password</label>
                <input type="password" {...register("password",{required:"Password is required"})}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                  placeholder="••••••••"/>
                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
              </div>

              <button
                disabled={!isValid||isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50">
                {isSubmitting ? "Signing in..." : "Sign in"}
                <ArrowRight size={18}/>
              </button>
            </form>

           

            <p className="mt-8 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link className="font-semibold text-blue-600 hover:text-blue-700" to="/sign-in">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
