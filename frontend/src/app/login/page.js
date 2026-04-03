"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { Input } from "../../components/Input";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [nextPath, setNextPath] = useState("/home");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    const next = url.searchParams.get("next");
    if (next) setNextPath(next);
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="mx-auto grid max-w-xl gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-300">
            Login to continue to FindMe.
          </p>
        </div>

        <Card>
          <form
            className="grid gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setError("");
              if (!form.identifier.trim() || !form.password) {
                setError("Please enter your email/username and password.");
                return;
              }
              setSubmitting(true);
              try {
                await login(form);
                router.push(nextPath || "/home");
              } catch (err) {
                setError(err.message || "Login failed.");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            <Input
              label="Email or Username"
              value={form.identifier}
              onChange={(e) => setForm((p) => ({ ...p, identifier: e.target.value }))}
              placeholder="you@company.com or username"
              autoComplete="username"
            />
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              placeholder="••••••••"
              autoComplete="current-password"
            />

            {error ? (
              <div className="rounded-xl border border-rose-900 bg-rose-950/40 px-3 py-2 text-sm text-rose-200">
                {error}
              </div>
            ) : null}

            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-slate-300">
                New here?{" "}
                <Link className="text-sky-300 hover:text-sky-200" href="/signup">
                  Create an account
                </Link>
              </p>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Logging in..." : "Login"}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </main>
  );
}

