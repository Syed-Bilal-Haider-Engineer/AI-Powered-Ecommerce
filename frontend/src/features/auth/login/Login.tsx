"use client";

import Link from "next/link";
import { useState } from "react";

import Input from "@/src/shared/ui/Input";
import Button from "@/src/shared/ui/Button";
import { useLogin } from "../queries/auth.queries";
import { useRouter } from 'next/navigation';

function Login() {

  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const loginMutation = useLogin();

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");
    if (!formData.email || !formData.password) {
      setError("Email and password are required");
      return;
    }

    try {
      await loginMutation.mutateAsync({
        email: formData.email,
        password: formData.password,
      });
      router.push("/")
    } catch (error: any) {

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
        className="w-full max-w-md rounded-3xl border border-[#f0ede8] bg-white p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)]"
      >
        <div className="mb-9 text-center">
          <h1 className="mb-2 font-serif text-3xl font-bold text-gray-900">
            Welcome back
          </h1>

          <p className="text-sm text-gray-400">
            Sign in to your Webshop account
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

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

        <Button
          type="submit"
          loading={loginMutation.isPending}
        >
          Sign In
        </Button>
        <div className="mt-5 text-center text-sm text-gray-400">
          No account?{" "}
          <Link
            href="/signup"
            className="font-bold text-[#c47c3e] hover:underline"
          >
            Create one
          </Link>
        </div>
        <div className="mt-6 rounded-xl bg-[#f9f7f4] p-4 text-xs text-gray-500">
          <span className="font-semibold text-gray-700">
            Demo:
          </span>{" "}
          admin@webshop.com / admin
        </div>
      </form>
    </div>
  );
}

export default Login;