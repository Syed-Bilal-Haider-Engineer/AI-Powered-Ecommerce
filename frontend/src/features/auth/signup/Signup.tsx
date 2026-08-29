"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/src/shared/ui/Input";
import Button from "@/src/shared/ui/Button";
import FormError from "@/src/shared/ui/FormError";
import { useSignup } from "../queries/auth.queries";
import { showSuccess } from "@/src/shared/ui/toast";
import { getRedirectPath } from "@/src/hooks/useAuthRedirect";

export default function Signup() {
  const router = useRouter();
  const signupMutation = useSignup();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await signupMutation.mutateAsync({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      showSuccess("Account created successfully!");
      router.replace(getRedirectPath("/"));
    } catch (err: any) {
      setError(err?.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f7] p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-neutral-100 bg-white p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)]"
      >
        <div className="mb-8 text-center">
          <h1 className="mb-2 font-serif text-3xl font-bold text-neutral-900">Create account</h1>
          <p className="text-sm text-neutral-500">Join WebShop for curated goods</p>
        </div>

        <FormError message={error} />
        <Input label="Full Name" type="text" placeholder="John Doe" value={form.name} onChange={set("name")} required/>
        <Input label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} required />
        <Input label="Password" type="password" placeholder="••••••••" value={form.password} onChange={set("password")} required />
        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          value={form.confirmPassword}
          onChange={set("confirmPassword")}
          required
        />

        <Button type="submit" loading={signupMutation.isPending} className="mt-2">
          Create Account
        </Button>

        <p className="mt-5 text-center text-sm text-neutral-500">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-amber-600 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}