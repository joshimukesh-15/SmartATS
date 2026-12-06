export function StatusBadge({ status, size = 'sm', className = '' }) {
  if (!status) return null;

  const normalized = String(status).trim();
  const upper = normalized.toUpperCase();

  const isReScoring = upper === 'RE-SCORING' || normalized === 'Re-scoring';
  const isProcessing = upper === 'PROCESSING';
  const isPending = upper === 'PENDING';
  const isCompleted = upper === 'COMPLETED';
  const isFailed = upper === 'FAILED';
  const isDuplicate = upper === 'DUPLICATE';

  let label = normalized;
  let badgeStyle = 'bg-surface-container text-ink border border-outline-variant/60';
  let isLive = false;

  if (isReScoring) {
    label = 'Re-scoring';
    badgeStyle = 'bg-primary-container text-on-primary-container border border-transparent';
    isLive = true;
  } else if (isProcessing) {
    label = 'Processing';
    badgeStyle = 'bg-primary-container text-on-primary-container border border-transparent';
    isLive = true;
  } else if (isPending) {
    label = 'Pending';
    badgeStyle = 'bg-surface-container text-ink-muted border border-outline-variant/60';
  } else if (isCompleted) {
    label = 'Completed';
    badgeStyle = 'bg-secondary-container text-on-secondary-container border border-transparent';
  } else if (isFailed || upper === 'REJECTED') {
    label = upper === 'REJECTED' ? 'Rejected' : 'Failed';
    badgeStyle = 'bg-error-container text-on-error-container border border-transparent';
  } else if (upper === 'HIRED') {
    label = 'Hired';
    badgeStyle = 'bg-success-container text-on-success-container border border-transparent';
  } else if (upper === 'OFFER') {
    label = 'Offer';
    badgeStyle = 'bg-warning-container text-on-warning-container border border-transparent';
  } else if (upper === 'INTERVIEWING' || upper === 'INTERVIEW') {
    label = 'Interviewing';
    badgeStyle = 'bg-primary-container text-on-primary-container border border-transparent';
  } else if (upper === 'REVIEWING') {
    label = 'Reviewing';
    badgeStyle = 'bg-tertiary-container text-on-tertiary-container border border-transparent';
  } else if (isDuplicate) {
    label = 'Duplicate';
    badgeStyle = 'bg-surface-container text-ink-muted border border-outline-variant/60';
  }

  const sizeClass = size === 'md' ? 'px-3 py-1 text-[13px]' : 'px-2.5 py-0.5 text-[13px]';

  return (
    <span
      data-testid="status-badge"
      className={`inline-flex items-center gap-1.5 rounded-[8px] font-medium select-none ${sizeClass} ${badgeStyle} ${className}`}
    >
      {isLive && (
        <span
          className="w-2 h-2 border-[1.5px] border-current border-t-transparent rounded-full animate-spin motion-reduce:animate-none shrink-0"
          aria-hidden="true"
        />
      )}
      <span>{label}</span>
    </span>
  );
}

export default StatusBadge;
