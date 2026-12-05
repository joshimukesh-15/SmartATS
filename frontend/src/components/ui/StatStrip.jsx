export function StatStrip({ items = [], className = '' }) {
  if (!items.length) return null;

  return (
    <div
      className={`rounded-[16px] border border-outline-variant/60 bg-surface-container-low grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-outline-variant/60 overflow-hidden ${className}`}
    >
      {items.map((item, idx) => (
        <div key={idx} className="p-5 sm:p-6 space-y-1.5 transition-colors hover:bg-surface-container">
          <div className="text-[13px] text-ink-muted font-medium">{item.label}</div>
          <div className="text-[28px] sm:text-[32px] font-semibold text-ink leading-tight tabular-nums tracking-[-0.02em]">
            {item.value}
          </div>
          {item.caption && <div className="text-[13px] text-ink-subtle">{item.caption}</div>}
        </div>
      ))}
    </div>
  );
}
