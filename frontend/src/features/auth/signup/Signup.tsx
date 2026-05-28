"use client";

import Link from "next/link";
import { useState } from "react";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    pass: "",
    confirm: "",
  });

  const [error, setError] = useState("");

  const set =
    (key: "name" | "email" | "pass" | "confirm") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setError("");
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#faf9f7] p-6">

      <div className="w-full max-w-md bg-white rounded-2xl border border-neutral-200 p-10 shadow-lg shadow-black/5 space-y-6">

        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900 font-serif">
            Create account
          </h1>
          <p className="text-sm text-neutral-500">
            Join WebShop for curated goods
          </p>
        </div>
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <input
            value={form.name}
            onChange={set("name")}
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm
            focus:outline-none focus:ring-2 focus:ring-neutral-300 transition"
          />

          <input
            value={form.email}
            onChange={set("email")}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm
            focus:outline-none focus:ring-2 focus:ring-neutral-300 transition"
          />

          <input
            value={form.pass}
            onChange={set("pass")}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm
            focus:outline-none focus:ring-2 focus:ring-neutral-300 transition"
          />

          <input
            value={form.confirm}
            onChange={set("confirm")}
            type="password"
            placeholder="Confirm Password"
            className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm
            focus:outline-none focus:ring-2 focus:ring-neutral-300 transition"
          />
        </div>
        <button
          className="w-full bg-neutral-900 text-white py-3 rounded-xl text-sm font-semibold
          hover:bg-neutral-800 transition shadow-sm hover:shadow-md active:scale-[0.99]"
        >
          Create Account
        </button>
        <div className="text-center text-sm text-neutral-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-amber-600 font-medium hover:text-amber-700"
          >
            Sign in
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Signup;