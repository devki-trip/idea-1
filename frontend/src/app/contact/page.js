"use client";

import { useState } from "react";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { Input } from "../../components/Input";

export default function ContactPage() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight">Contact</h1>
        <p className="mt-2 text-sm text-slate-300">
          Send feedback, partnership requests, or safety concerns.
        </p>

        <Card className="mt-8">
          {done ? (
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200">
              Thanks — we received your message (mock).
            </div>
          ) : (
            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Name"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                />
                <Input
                  label="Email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                />
              </div>
              <label className="block">
                <span className="text-sm font-medium text-slate-200">Message</span>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  rows={6}
                  className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring"
                  placeholder="Write your message..."
                />
              </label>
              <div className="flex justify-end">
                <Button type="submit">Send</Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </main>
  );
}

