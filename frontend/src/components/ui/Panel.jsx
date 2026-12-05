export function Panel({
  children,
  className = '',
  subtle = false,
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      className={`rounded-[16px] border border-outline-variant/60 ${
        subtle ? 'bg-surface-container' : 'bg-surface-container-low'
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
