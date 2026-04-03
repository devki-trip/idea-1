"use client";

import { useState } from "react";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { Input } from "../../components/Input";

export default function SettingsPage() {
  const [privacy, setPrivacy] = useState({
    showCountry: false,
    allowMessages: true,
  });

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>
        <p className="mt-2 text-sm text-slate-300">
          Security and privacy controls (MVP UI).
        </p>

        <Card className="mt-8">
          <h2 className="text-lg font-semibold">Change password</h2>
          <p className="mt-1 text-sm text-slate-400">
            Backend endpoint can be added next; UI is ready.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Input label="New password" type="password" placeholder="••••••••" />
            <Input label="Confirm" type="password" placeholder="••••••••" />
          </div>
          <div className="mt-4 flex justify-end">
            <Button variant="secondary" type="button">
              Update password
            </Button>
          </div>
        </Card>

        <Card className="mt-4">
          <h2 className="text-lg font-semibold">Privacy</h2>
          <div className="mt-4 space-y-3 text-sm">
            <label className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 px-4 py-3">
              <span>
                <span className="font-semibold">Show country</span>
                <span className="block text-xs text-slate-400">
                  Optional, based on IP (if enabled).
                </span>
              </span>
              <input
                type="checkbox"
                checked={privacy.showCountry}
                onChange={(e) => setPrivacy((p) => ({ ...p, showCountry: e.target.checked }))}
                className="h-5 w-5 accent-sky-400"
              />
            </label>

            <label className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 px-4 py-3">
              <span>
                <span className="font-semibold">Allow messages</span>
                <span className="block text-xs text-slate-400">
                  Enable/disable text chat (UI only).
                </span>
              </span>
              <input
                type="checkbox"
                checked={privacy.allowMessages}
                onChange={(e) =>
                  setPrivacy((p) => ({ ...p, allowMessages: e.target.checked }))
                }
                className="h-5 w-5 accent-sky-400"
              />
            </label>
          </div>
        </Card>
      </div>
    </main>
  );
}

