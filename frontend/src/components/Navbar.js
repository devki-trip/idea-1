"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { Button } from "./Button";

function NavLink({ href, children }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={[
        "rounded-lg px-3 py-2 text-sm font-medium transition",
        active ? "bg-slate-900 text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}

export function Navbar() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-900/80 bg-slate-950/60 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-400" />
          <span className="text-sm font-extrabold tracking-tight">FindMe</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink href="/home">Home</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          {loading ? (
            <div className="h-9 w-24 animate-pulse rounded-xl bg-slate-900" />
          ) : user ? (
            <>
              <Link
                href="/profile"
                className="hidden rounded-xl border border-slate-800 bg-slate-900/40 px-3 py-2 text-sm text-slate-200 hover:bg-slate-900 md:block"
              >
                @{user.username}
              </Link>
              <Button
                variant="secondary"
                onClick={async () => {
                  await logout();
                  router.push("/");
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-900"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-xl bg-sky-500 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

