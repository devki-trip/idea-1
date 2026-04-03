export function Input({ label, error, className = "", ...props }) {
  return (
    <label className="block">
      {label ? <span className="text-sm font-medium text-slate-200">{label}</span> : null}
      <input
        className={[
          "mt-2 w-full rounded-xl border bg-slate-950 px-3 py-2 text-sm outline-none ring-sky-500 focus:ring",
          error ? "border-rose-600" : "border-slate-800",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? <p className="mt-2 text-xs text-rose-400">{error}</p> : null}
    </label>
  );
}

