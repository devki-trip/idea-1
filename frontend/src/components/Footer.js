import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold">FindMe</p>
            <p className="mt-1 text-xs text-slate-400">
              Meet new people instantly. Be kind. Stay safe.
            </p>
          </div>
          <div className="flex gap-4 text-sm text-slate-300">
            <Link className="hover:text-white" href="/about">
              About
            </Link>
            <Link className="hover:text-white" href="/contact">
              Contact
            </Link>
            <a className="hover:text-white" href="https://github.com/" target="_blank" rel="noreferrer">
              Status
            </a>
          </div>
        </div>
        <p className="mt-8 text-xs text-slate-500">© {new Date().getFullYear()} FindMe</p>
      </div>
    </footer>
  );
}

