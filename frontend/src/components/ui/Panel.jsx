export function Panel({
  children,
  className = '',
  subtle = false,
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      className={`rounded-[14px] border border-outline-variant ${
        subtle
          ? 'bg-surface-container-low'
          : 'bg-surface-container-lowest shadow-[var(--shadow-sm)]'
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
