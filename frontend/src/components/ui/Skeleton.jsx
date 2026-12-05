export function Skeleton({ className = '', ...props }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[12px] bg-surface-container before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.6s_infinite] motion-reduce:before:animate-none before:bg-gradient-to-r before:from-transparent before:via-ink/5 dark:before:via-white/5 before:to-transparent ${className}`}
      {...props}
    />
  );
}
