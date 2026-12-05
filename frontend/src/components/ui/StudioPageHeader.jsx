export function StudioPageHeader({
  title,
  description,
  actions,
  className = '',
}) {
  return (
    <div className={`mb-6 border-b border-outline-variant/60 pb-6 ${className}`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.2] text-ink">
            {title}
          </h1>
          {description && (
            <p className="mt-1.5 text-[14px] leading-[1.5] text-ink-muted max-w-2xl">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
      </div>
    </div>
  );
}
export default StudioPageHeader;
