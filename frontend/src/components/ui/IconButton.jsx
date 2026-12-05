import { forwardRef } from 'react';

const VARIANTS = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover active:opacity-95 border border-transparent',
  secondary: 'bg-secondary-container hover:bg-surface-container-highest text-on-secondary-container border border-transparent',
  ghost:
    'bg-transparent hover:bg-surface-container active:bg-surface-container-high text-ink-muted hover:text-ink border border-transparent',
  danger: 'bg-error text-on-error hover:opacity-90 border border-transparent',
};

const SIZES = {
  sm: 'w-8 h-8 p-1.5 text-[13px]',
  md: 'w-10 h-10 p-2 text-[14px]',
  lg: 'w-11 h-11 p-2.5 text-[15px]',
};

export const IconButton = forwardRef(function IconButton(
  {
    children,
    variant = 'ghost',
    size = 'md',
    className = '',
    'aria-label': ariaLabel,
    disabled = false,
    type = 'button',
    ...props
  },
  ref
) {
  const variantClass = VARIANTS[variant] || VARIANTS.ghost;
  const sizeClass = SIZES[size] || SIZES.md;

  return (
    <button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-full transition-[background-color,color,transform] duration-150 motion-reduce:transition-none active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});
