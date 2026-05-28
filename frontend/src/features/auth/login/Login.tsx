"use client";

import { useState } from "react";
import Link from "next/link";

function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setError("");

    if (!email || !pass) {
      setError("Email and password are required");
      return;
    }

    if (pass.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      console.log("Login success");
    }, 500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#faf9f7] p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="w-full max-w-md bg-white rounded-2xl border border-[#f0ede8] p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)]"
      >
        <div className="text-center mb-9">
          <h1 className="text-2xl font-bold text-gray-900 mb-2 font-serif">
            Welcome back
          </h1>
          <p className="text-sm text-gray-400">
            Sign in to your Webshop account
          </p>
        </div>
        {error && (
          <div className="mb-5 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-300"
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password
          </label>
          <input
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-300"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gray-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-black transition disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
        <div className="text-center text-sm text-gray-400 mt-4">
          No account?{" "}
          <Link
            href="/signup"
            className="text-[#c47c3e] font-bold hover:underline"
          >
            Create one
          </Link>
        </div>
        <div className="mt-5 p-3 bg-[#f9f7f4] rounded-lg text-xs text-gray-400">
          <span className="font-semibold text-gray-600">Demo:</span>{" "}
          admin@webshop.com / admin
        </div>

      </form>
    </div>
  );
}

export default Login;