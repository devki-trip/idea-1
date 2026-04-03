export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight">About FindMe</h1>
        <p className="mt-4 text-sm text-slate-300">
          FindMe helps you meet new people instantly through 1-on-1 video chat.
          We’re building a fast, modern experience with safety-first foundations:
          reporting, rate limiting, and future moderation integrations.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <p className="text-sm font-semibold">Principles</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
            <li>Respect and consent are non-negotiable.</li>
            <li>Speed and simplicity for meeting new people.</li>
            <li>Scalable architecture for growth.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

