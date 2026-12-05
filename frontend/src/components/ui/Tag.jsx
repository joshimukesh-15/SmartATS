const VARIANTS = {
  default: 'bg-surface-container text-ink border border-outline-variant/60',
  matched: 'bg-secondary-container text-on-secondary-container border border-transparent font-medium',
  missing: 'bg-surface text-ink-muted border border-dashed border-outline-variant',
  primary: 'bg-primary-container text-on-primary-container border border-transparent',
  outline: 'bg-transparent text-ink border border-outline-variant',
};

export function Tag({
  children,
  variant = 'default',
  className = '',
  leftIcon,
  onRemove,
  ...props
}) {
  const variantClass = VARIANTS[variant] || VARIANTS.default;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] text-[13px] font-medium transition-colors select-none ${variantClass} ${className}`}
      {...props}
    >
      {leftIcon}
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove tag"
          className="ml-1 hover:text-ink focus-visible:outline-1 focus-visible:outline-primary rounded-xs"
        >
          ×
        </button>
      )}
    </span>
  );
}

export function Badge({ children, variant = 'default', className = '', ...props }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-[8px] text-[13px] font-medium select-none ${
        VARIANTS[variant] || VARIANTS.default
      } ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
