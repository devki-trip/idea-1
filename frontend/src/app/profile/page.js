"use client";

import { useState } from "react";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { Input } from "../../components/Input";
import { useAuth } from "../../context/AuthContext";
import { apiFetch } from "../../lib/api";

export default function ProfilePage() {
  const { user, refresh } = useAuth();
  const [username, setUsername] = useState(user?.username || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight">Profile</h1>
        <p className="mt-2 text-sm text-slate-300">Manage your FindMe identity.</p>

        <Card className="mt-8">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-400 to-sky-400" />
            <div>
              <p className="text-sm font-semibold">@{user?.username}</p>
              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            <Input
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="new_username"
            />

            {error ? (
              <div className="rounded-xl border border-rose-900 bg-rose-950/40 px-3 py-2 text-sm text-rose-200">
                {error}
              </div>
            ) : null}
            {ok ? (
              <div className="rounded-xl border border-emerald-900 bg-emerald-950/30 px-3 py-2 text-sm text-emerald-200">
                Updated.
              </div>
            ) : null}

            <div className="flex justify-end">
              <Button
                variant="secondary"
                disabled={saving}
                onClick={async () => {
                  setError("");
                  setOk(false);
                  setSaving(true);
                  try {
                    await apiFetch("/api/users/me", {
                      method: "PATCH",
                      body: { username },
                    });
                    await refresh();
                    setOk(true);
                  } catch (err) {
                    setError(err.message || "Update failed.");
                  } finally {
                    setSaving(false);
                  }
                }}
              >
                {saving ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}

