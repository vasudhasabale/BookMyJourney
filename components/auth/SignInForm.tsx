"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

const inputClass =
  "w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none";

export default function SignInForm() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
        credentials: "include",
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Sign in failed");
        setLoading(false);
        return;
      }

      await refreshUser();
      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2">
            {error}
          </p>
        )}
        <div>
          <label htmlFor="signin-email" className="block text-sm font-medium text-ink mb-1">
            Email
          </label>
          <input
            type="email"
            id="signin-email"
            name="email"
            required
            className={inputClass}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="signin-password" className="block text-sm font-medium text-ink mb-1">
            Password
          </label>
          <input
            type="password"
            id="signin-password"
            name="password"
            required
            className={inputClass}
            placeholder="Your password"
            autoComplete="current-password"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper disabled:opacity-50"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="mt-5 text-sm text-mute">
        Don’t have an account?{" "}
        <Link href="/signup" className="text-accent no-underline hover:text-accent-hover">
          Sign up
        </Link>
      </p>
    </div>
  );
}
