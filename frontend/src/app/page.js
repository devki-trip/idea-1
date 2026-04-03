export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(56,189,248,0.25),rgba(15,23,42,0))]" />
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-flex rounded-full border border-slate-800 bg-slate-900/40 px-3 py-1 text-xs text-slate-200">
                FindMe • Real-time video chat
              </p>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
                Meet New People Instantly
              </h1>
              <p className="mt-4 max-w-xl text-base text-slate-300">
                Jump into a 1-on-1 video chat with strangers around the world.
                Fast matchmaking, modern UI, and safety-first foundations.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/chat"
                  className="rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400"
                >
                  Start Chatting
                </a>
                <a
                  href="/login"
                  className="rounded-xl border border-slate-800 bg-slate-900/40 px-5 py-3 text-sm font-semibold text-slate-100 hover:bg-slate-900"
                >
                  Login
                </a>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3 text-xs text-slate-300">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-3">
                  <p className="font-semibold text-white">Fast</p>
                  <p className="mt-1 text-slate-400">Instant matching</p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-3">
                  <p className="font-semibold text-white">Anonymous</p>
                  <p className="mt-1 text-slate-400">No pressure</p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-3">
                  <p className="font-semibold text-white">Global</p>
                  <p className="mt-1 text-slate-400">Meet anyone</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/30 p-6">
              <div className="grid gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <p className="text-sm font-semibold">How it works</p>
                  <ol className="mt-3 space-y-2 text-sm text-slate-300">
                    <li>1. Login (or sign up) for a safer experience.</li>
                    <li>2. Start a chat and get matched instantly.</li>
                    <li>3. Hit Next any time. Report abuse in one click.</li>
                  </ol>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-sm font-semibold">Built for speed</p>
                    <p className="mt-2 text-sm text-slate-400">
                      WebRTC peer-to-peer video with Socket.io signaling.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-sm font-semibold">Safety-ready</p>
                    <p className="mt-2 text-sm text-slate-400">
                      Reports, rate limiting, and moderation hooks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight">Testimonials</h2>
        <p className="mt-2 text-sm text-slate-300">Mock feedback from early users.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { name: "Aria", text: "Matched in seconds. The UI feels premium." },
            { name: "Noah", text: "Next button is instant. Great experience." },
            { name: "Mina", text: "Clean, safe, and surprisingly smooth video." },
          ].map((t) => (
            <div key={t.name} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <p className="text-sm text-slate-200">“{t.text}”</p>
              <p className="mt-3 text-xs text-slate-400">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
