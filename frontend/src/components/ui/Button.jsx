import { forwardRef } from 'react';

const VARIANTS = {
  primary:
    'bg-primary text-on-primary border border-transparent hover:bg-primary-hover shadow-[var(--shadow-sm)]',
  secondary:
    'bg-surface-container-lowest hover:bg-surface-container-low border border-outline-variant hover:border-[var(--border-strong)] text-ink shadow-[var(--shadow-xs)]',
  ghost: 'bg-transparent hover:bg-surface-container active:bg-surface-container-high text-ink-muted hover:text-ink border border-transparent',
  danger: 'bg-error text-on-error hover:bg-danger-hover border border-transparent shadow-[var(--shadow-sm)]',
  outline:
    'bg-transparent hover:bg-surface-container-low active:bg-surface-container border border-[var(--border-strong)] text-ink',
};

const SIZES = {
  sm: 'px-3.5 py-1.5 text-[13px] h-8 gap-1.5',
  md: 'px-5 py-2 text-[14px] h-10 gap-2',
  lg: 'px-6 py-2.5 text-[15px] h-11 gap-2.5',
};

export const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    loading = false,
    leftIcon,
    rightIcon,
    type = 'button',
    ...props
  },
  ref
) {
  const variantClass = VARIANTS[variant] || VARIANTS.primary;
  const sizeClass = SIZES[size] || SIZES.md;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center whitespace-nowrap font-medium rounded-full transition-[background-color,color,opacity,transform] duration-150 motion-reduce:transition-none active:scale-[0.98] motion-reduce:active:scale-100 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!loading && rightIcon}
    </button>
  );
});
