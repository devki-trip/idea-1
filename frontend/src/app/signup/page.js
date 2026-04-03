"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { Input } from "../../components/Input";
import { useAuth } from "../../context/AuthContext";

function validate({ username, email, password, confirmPassword }) {
  const errors = {};
  if (!/^[a-zA-Z0-9_]{3,24}$/.test(username || "")) {
    errors.username = "3-24 chars (letters, numbers, underscore).";
  }
  if (!/^\S+@\S+\.\S+$/.test(email || "")) {
    errors.email = "Enter a valid email.";
  }
  if ((password || "").length < 8) {
    errors.password = "At least 8 characters.";
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
  return errors;
}

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="mx-auto grid max-w-xl gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Create your account</h1>
          <p className="mt-2 text-sm text-slate-300">
            Join FindMe and start meeting people instantly.
          </p>
        </div>

        <Card>
          <form
            className="grid gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setError("");
              const errors = validate(form);
              setFieldErrors(errors);
              if (Object.keys(errors).length) return;

              setSubmitting(true);
              try {
                await signup(form);
                router.push("/home");
              } catch (err) {
                setError(err.message || "Signup failed.");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            <Input
              label="Username"
              value={form.username}
              error={fieldErrors.username}
              onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
              placeholder="cool_person"
              autoComplete="username"
            />
            <Input
              label="Email"
              value={form.email}
              error={fieldErrors.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="you@company.com"
              autoComplete="email"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Password"
                type="password"
                value={form.password}
                error={fieldErrors.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                autoComplete="new-password"
              />
              <Input
                label="Confirm password"
                type="password"
                value={form.confirmPassword}
                error={fieldErrors.confirmPassword}
                onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </div>

            {error ? (
              <div className="rounded-xl border border-rose-900 bg-rose-950/40 px-3 py-2 text-sm text-rose-200">
                {error}
              </div>
            ) : null}

            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-slate-300">
                Already have an account?{" "}
                <Link className="text-sky-300 hover:text-sky-200" href="/login">
                  Login
                </Link>
              </p>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Creating..." : "Sign up"}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </main>
  );
}

