export function DemoCredentials({
  title = "Demo credentials",
  items,
}: {
  title?: string;
  items: { label: string; value: string }[];
}) {
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <div
      className="mt-8 rounded-2xl border-2 border-dashed border-kid-primary/30 bg-kid-primary/5 p-4"
      aria-label="Demo login credentials"
    >
      <p className="text-center text-xs font-bold uppercase tracking-wide text-kid-primary">
        {title}
      </p>
      <dl className="mt-3 space-y-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-4 rounded-xl bg-white/80 px-3 py-2 text-sm dark:bg-card/80"
          >
            <dt className="font-medium text-kid-text/60">{item.label}</dt>
            <dd className="font-mono font-semibold text-kid-text">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
