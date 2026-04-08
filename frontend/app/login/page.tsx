"use client";

import React, { useState } from "react";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setLoading(true);

        try {
            const res = await fetch("http://127.0.0.1:8000/api/auth/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.detail || "Login failed");
            }

            // ✅ Save token
            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);

            // ✅ Redirect
            window.location.href = "/dashboard";
        } catch (error: any) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white w-[400px] p-8 rounded-2xl shadow-xl">

                <h1 className="text-3xl font-bold text-center mb-6">
                    🍔 Food Delivery
                </h1>

                <p className="text-center text-gray-500 mb-6">
                    Login to your account
                </p>

                {/* Username */}
                <input
                    type="text"
                    placeholder="Username"
                    className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-black"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                {/* Password */}
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 border rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-black"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {/* Button */}
                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
                <p className="text-center text-sm mt-4">
                    Don’t have an account?{" "}
                    <a href="/register" className="text-blue-500">
                        Register
                    </a>
                </p>
            </div>
        </div>
    );
}