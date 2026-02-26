"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

const inputClass =
  "w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none";

export default function SignUpForm() {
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
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password, name: name.trim() || undefined }),
        credentials: "include",
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Sign up failed");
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
          <label htmlFor="signup-name" className="block text-sm font-medium text-ink mb-1">
            Name
          </label>
          <input
            type="text"
            id="signup-name"
            name="name"
            className={inputClass}
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="signup-email" className="block text-sm font-medium text-ink mb-1">
            Email
          </label>
          <input
            type="email"
            id="signup-email"
            name="email"
            required
            className={inputClass}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="signup-password" className="block text-sm font-medium text-ink mb-1">
            Password
          </label>
          <input
            type="password"
            id="signup-password"
            name="password"
            required
            minLength={6}
            className={inputClass}
            placeholder="At least 6 characters"
            autoComplete="new-password"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper disabled:opacity-50"
        >
          {loading ? "Creating account…" : "Sign up"}
        </button>
      </form>
      <p className="mt-5 text-sm text-mute">
        Already have an account?{" "}
        <Link href="/signin" className="text-accent no-underline hover:text-accent-hover">
          Sign in
        </Link>
      </p>
    </div>
  );
}
