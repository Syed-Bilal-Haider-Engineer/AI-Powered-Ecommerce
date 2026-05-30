"use client";

import Link from "next/link";
import { useState } from "react";

import Input from "@/src/shared/ui/Input";
import Button from "@/src/shared/ui/Button";
import { useSignup } from "../queries/auth.queries";


function Signup() {
  const signupMutation = useSignup();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (field: string, value: string) => {
    setError("");

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setError("");

  try {
    await signupMutation.mutateAsync({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });

    console.log("Signup success");
  } catch (error: any) {
    console.log("error =>",error)
    setError(
      error?.response?.data?.message ||
        "Something went wrong"
    );
  }
};

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f7] p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)]"
      >
        <div className="mb-8 text-center">
          <h1 className="mb-2 font-serif text-3xl font-bold text-gray-900">
            Create account
          </h1>

          <p className="text-sm text-neutral-500">
            Join WebShop for curated goods
          </p>
        </div>
        {error && (
          <div className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}
        <Input
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={formData.name}
          onChange={(e) =>
            handleChange("name", e.target.value)
          }
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) =>
            handleChange("email", e.target.value)
          }
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={(e) =>
            handleChange("password", e.target.value)
          }
        />

        {/* Confirm Password */}
        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={(e) =>
            handleChange("confirmPassword", e.target.value)
          }
        />

        {/* Submit */}
        <Button
          type="submit"
          loading={signupMutation.isPending}
          className="mt-2"
        >
          Create Account
        </Button>

        {/* Footer */}
        <div className="mt-5 text-center text-sm text-neutral-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-amber-600 transition hover:text-amber-700"
          >
            Sign in
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Signup;