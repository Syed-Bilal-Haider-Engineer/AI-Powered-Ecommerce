"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/src/shared/ui/Input";
import Button from "@/src/shared/ui/Button";
import FormError from "@/src/shared/ui/FormError";
import { useLogin } from "../queries/auth.queries";
import { showError, showSuccess } from "@/src/shared/ui/toast";
import { getRedirectPath } from "@/src/hooks/useAuthRedirect";

export default function Login() {
  const router = useRouter();
  const loginMutation = useLogin();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }

    try {
      await loginMutation.mutateAsync({ email: form.email, password: form.password });
      showSuccess("Login successful!");
      router.replace(getRedirectPath("/"));
    } catch (err: any) {
      setError(err?.response?.data?.message || "Invalid credentials.");
      showError(err?.response?.data?.message ?? "Invalid credentials.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f7] p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-neutral-100 bg-white p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)]"
      >
        <div className="mb-8 text-center">
          <h1 className="mb-2 font-serif text-3xl font-bold text-neutral-900">Welcome back</h1>
          <p className="text-sm text-neutral-500">Sign in to your WebShop account</p>
        </div>

        <FormError message={error} />

        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={set("email")}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={set("password")}
          required
         />

        <Button type="submit" loading={loginMutation.isPending} className="mt-2">
          Sign In
        </Button>

        <p className="mt-5 text-center text-sm text-neutral-500">
          No account?{" "}
          <Link href="/signup" className="font-semibold text-amber-600 hover:underline">
            Create one
          </Link>
        </p>

        <div className="mt-6 rounded-xl bg-neutral-50 p-4 text-xs text-neutral-500">
          <span className="font-semibold text-neutral-700">Demo admin: </span>
          admin@example.com / Admin123!
        </div>
      </form>
    </div>
  );
}