/** Label and value rows used in the detail page tabs. */
export function SpecList({
  rows,
}: {
  rows: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/[0.02]">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="grid gap-1 px-5 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6"
        >
          <dt className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase sm:pt-0.5">
            {label}
          </dt>
          <dd className="text-sm text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
