import { normalizeStage, displayName } from '../constants';

function getInitials(name = '') {
  if (!name) return 'C';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'C';
  return parts.slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

export default function CandidateListItem({
  candidate,
  index,
  selected,
  compared,
  breakdown = {},
  onSelect,
  onToggleCompare,
  anySelected = false,
}) {
  const stage = normalizeStage(candidate.review_stage);
  const cleanName = displayName(candidate.candidate_name);
  const initials = getInitials(cleanName);
  const rank = candidate.rank || index + 1;
  const score = Number(breakdown.finalScore || candidate.final_score || 0).toFixed(1);

  return (
    <div
      className={`group relative flex h-[60px] min-h-[60px] w-full items-center gap-2.5 border-l-[3px] px-3.5 transition-colors motion-reduce:transition-none ${
        selected
          ? 'border-l-primary bg-secondary-container/50 text-ink'
          : 'border-l-transparent bg-transparent hover:bg-surface-container/60'
      }`}
    >
      <div
        className={`shrink-0 transition-opacity ${
          compared || anySelected ? 'opacity-100' : 'opacity-45 group-hover:opacity-100 focus-within:opacity-100'
        }`}
      >
        <input
          type="checkbox"
          checked={Boolean(compared)}
          onChange={onToggleCompare}
          className="h-4 w-4 cursor-pointer rounded border-outline accent-primary"
          aria-label={`Add ${cleanName} to comparison`}
        />
      </div>

      <button
        type="button"
        onClick={onSelect}
        aria-current={selected ? 'true' : undefined}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left select-none focus-visible:outline-2 focus-visible:outline-primary rounded-[6px] py-1"
      >
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${
            selected
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container-high text-ink'
          }`}
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-semibold text-ink leading-snug">{cleanName}</div>
          <div className="truncate text-[12px] text-ink-muted leading-snug flex items-center gap-1.5">
            <span className={Number(rank) === 1 ? 'font-semibold text-primary' : 'tabular-nums'}>
              #{rank}
            </span>
            <span aria-hidden="true">·</span>
            <span>{stage}</span>
          </div>
        </div>
        <div className="ml-auto shrink-0 text-[13px] font-semibold tabular-nums text-ink">
          {score}%
        </div>
      </button>
    </div>
  );
}
