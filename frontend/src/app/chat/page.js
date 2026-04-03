"use client";

import { useState } from "react";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { useChatClient } from "../../hooks/useChatClient";

export default function ChatPage() {
  const [draft, setDraft] = useState("");
  const {
    connected,
    error,
    hasPeer,
    localVideoRef,
    messages,
    next,
    remoteVideoRef,
    report,
    sendMessage,
    start,
    status,
  } = useChatClient();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Video Chat</h1>
            <p className="mt-2 text-sm text-slate-300">
              1-on-1 random matching. Use Next any time.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-300">
            <span className="rounded-full border border-slate-800 bg-slate-900/40 px-3 py-1">
              Socket: {connected ? "connected" : "disconnected"}
            </span>
            <span className="rounded-full border border-slate-800 bg-slate-900/40 px-3 py-1">
              Status: {status}
            </span>
            {error ? (
              <span className="rounded-full border border-rose-900 bg-rose-950/40 px-3 py-1 text-rose-200">
                {error}
              </span>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-4">
            <p className="text-xs font-semibold text-slate-300">You</p>
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="mt-3 h-72 w-full rounded-2xl bg-black object-cover"
            />
          </Card>

          <Card className="p-4">
            <p className="text-xs font-semibold text-slate-300">Stranger</p>
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="mt-3 h-72 w-full rounded-2xl bg-black object-cover"
            />
          </Card>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button onClick={start}>Start</Button>
          <Button variant="secondary" onClick={next} disabled={!connected}>
            Next
          </Button>
          <Button variant="danger" onClick={report} disabled={!hasPeer}>
            Report
          </Button>
        </div>

        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Text Chat</h2>
            <p className="text-xs text-slate-400">Keep it respectful.</p>
          </div>

          <div className="mt-4 h-56 space-y-2 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950 p-3">
            {messages.length ? (
              messages.map((entry, index) => (
                <p key={`${entry.sentAt}-${index}`} className="text-sm">
                  <span className="font-semibold text-sky-300">{entry.author}: </span>
                  <span className="text-slate-100">{entry.message}</span>
                </p>
              ))
            ) : (
              <p className="text-sm text-slate-400">No messages yet.</p>
            )}
          </div>

          <form
            className="mt-4 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(draft);
              setDraft("");
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type a message..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring"
            />
            <Button type="submit" variant="secondary">
              Send
            </Button>
          </form>
        </Card>
      </div>
    </main>
  );
}

