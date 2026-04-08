"use client";

import { useState } from "react";
import API from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login/", form);

      // Save JWT
      localStorage.setItem("token", res.data.access);

      // Redirect after login
      router.push("/");
    } catch {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12 text-[#2a211d]">
      <section className="w-full max-w-5xl overflow-hidden rounded-4xl border border-[#f0dcc4] bg-[#fffdf9]/90 shadow-[0_28px_70px_rgba(229,106,23,0.22)] backdrop-blur-sm lg:grid lg:grid-cols-2">
        <div className="relative hidden bg-linear-to-br from-[#ffe6c4] via-[#ffd7a6] to-[#ffc680] p-8 lg:block lg:p-10">
          <div className="absolute -left-10 -top-10 h-44 w-44 rounded-full bg-white/35 blur-2xl" aria-hidden />
          <div className="relative space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8f4d16]">Welcome back</p>
            <h1 className="text-4xl font-black leading-tight text-[#402819]">Pick up where your cravings paused.</h1>
            <p className="text-[#613f2a]">
              Sign in to view recent orders, track riders live, and unlock your saved restaurants.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8 lg:p-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a4306]">Account access</p>
            <h2 className="text-3xl font-extrabold">Sign in</h2>
          </div>

          <label className="block text-sm font-semibold text-[#6a5040]" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            type="text"
            required
            placeholder="Enter your username"
            className="w-full rounded-xl border border-[#dfc2a2] bg-white px-4 py-3 outline-none transition focus:border-[#d06e2b] focus:ring-4 focus:ring-[#f8d7b6]"
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />

          <label className="block text-sm font-semibold text-[#6a5040]" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            placeholder="Enter your password"
            className="w-full rounded-xl border border-[#dfc2a2] bg-white px-4 py-3 outline-none transition focus:border-[#d06e2b] focus:ring-4 focus:ring-[#f8d7b6]"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          {error && (
            <p className="rounded-lg border border-[#efb8b3] bg-[#fdeceb] px-3 py-2 text-sm font-medium text-[#9c2b23]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#e56a17] px-4 py-3 font-semibold text-white transition hover:bg-[#bc4a00] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-sm text-[#6f5848]">
            New here?{" "}
            <Link href="/register" className="font-semibold text-[#a44807] hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}