"use client";

import Link from "next/link";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { useAuth } from "../../context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid gap-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Home</h1>
            <p className="mt-2 text-sm text-slate-300">
              Welcome back{user?.username ? `, @${user.username}` : ""}.
            </p>
          </div>
          <Link href="/chat">
            <Button>Start Video Chat</Button>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <p className="text-xs font-semibold text-slate-300">Profile</p>
            <p className="mt-3 text-sm">
              <span className="text-slate-400">Username:</span>{" "}
              <span className="font-semibold text-white">@{user?.username}</span>
            </p>
            <p className="mt-1 text-sm">
              <span className="text-slate-400">Email:</span>{" "}
              <span className="text-slate-200">{user?.email}</span>
            </p>
            <Link className="mt-4 inline-block text-sm font-semibold text-sky-300 hover:text-sky-200" href="/profile">
              Manage profile →
            </Link>
          </Card>

          <Card>
            <p className="text-xs font-semibold text-slate-300">Recent activity</p>
            <p className="mt-3 text-sm text-slate-400">
              Coming soon: session history, safety flags, and preferences.
            </p>
          </Card>

          <Card>
            <p className="text-xs font-semibold text-slate-300">Safety</p>
            <p className="mt-3 text-sm text-slate-400">
              You can report abuse anytime. AI moderation hooks are ready to integrate.
            </p>
            <Link className="mt-4 inline-block text-sm font-semibold text-sky-300 hover:text-sky-200" href="/settings">
              Settings →
            </Link>
          </Card>
        </div>
      </div>
    </main>
  );
}

