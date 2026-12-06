import { Check, AlertCircle, MessageSquare, GraduationCap, Briefcase } from 'lucide-react';

function getFitVerdict(score) {
  if (score >= 80) {
    return { label: 'Strong match', badgeClass: 'bg-success-container text-on-success-container' };
  }
  if (score >= 60) {
    return { label: 'Moderate fit', badgeClass: 'bg-tertiary-container text-on-tertiary-container' };
  }
  return { label: 'Needs review', badgeClass: 'bg-warning-container text-on-warning-container' };
}

export default function ScoreCard({
  candidate,
  breakdown,
  parts,
  insights,
  matchedSkills = [],
  requiredSkills = [],
  onOpenActivity,
  onOpenSkills,
}) {
  const numericScore = Number(breakdown.finalScore || 0);
  const finalScore = numericScore.toFixed(1);
  const verdict = getFitVerdict(numericScore);
  const missingFromRequired = requiredSkills.filter(
    (req) => !matchedSkills.some((m) => m.toLowerCase().trim() === req.toLowerCase().trim())
  );
  const latestNote = candidate?.notes?.[0];
  const latestHistory = candidate?.status_history?.[0];
  const hasSignals =
    matchedSkills.length > 0 ||
    missingFromRequired.length > 0 ||
    insights.strengths.length > 0 ||
    insights.gaps.length > 0;

  return (
    <div
      className={`grid grid-cols-1 gap-6 items-start ${
        hasSignals ? 'xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]' : ''
      }`}
    >
      {/* Left Column: Structured 4-Pillar Score Breakdown + Candidate Context */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-[17px] font-semibold text-ink">Score breakdown</h3>
              <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${verdict.badgeClass}`}>
                {verdict.label}
              </span>
            </div>
            <p className="mt-1 text-[13px] text-ink-muted">
              Final score is the sum of weighted points from four parts.
            </p>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[44px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-ink">
              {finalScore}
            </span>
            <span className="text-[13px] text-ink-muted">out of 100 points</span>
          </div>
        </div>

        {/* Stacked Proportional Contribution Bar */}
        <div
          className="flex h-3 overflow-hidden rounded-full bg-surface-container"
          role="progressbar"
          aria-label="Overall fit score"
          aria-valuenow={Math.round(numericScore)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {parts.map((p) => (
            <i
              key={p.name}
              style={{ width: `${Math.min(Math.max(p.points, 0), 100)}%` }}
              className={`block h-full transition-[width] duration-500 ease-out motion-reduce:transition-none ${p.barClass}`}
              title={`${p.name}: ${p.points.toFixed(1)} pts`}
            />
          ))}
        </div>

        {/* Readable Pillar Breakdown Table */}
        <div className="rounded-[12px] border border-outline-variant/60 bg-surface-container-low/40 px-4 py-1">
          <div className="grid grid-cols-[minmax(120px,1.8fr)_60px_68px_64px] items-center gap-3 py-2.5 text-[12px] font-semibold text-ink-muted">
            <span>Part</span>
            <span className="text-right">Weight</span>
            <span className="text-right">Match</span>
            <span className="text-right">Points</span>
          </div>
          <div className="divide-y divide-outline-variant/50">
            {parts.map((p) => (
              <div
                key={p.name}
                className="grid grid-cols-[minmax(120px,1.8fr)_60px_68px_64px] items-center gap-3 py-3 text-[14px]"
              >
                <div className="flex min-w-0 items-center font-medium text-ink">
                  <span className={`mr-2.5 inline-block h-2.5 w-2.5 shrink-0 rounded-[3px] ${p.dotClass}`} aria-hidden="true" />
                  <span className="truncate">{p.name}</span>
                </div>
                <span className="text-right tabular-nums text-ink-muted">{p.weight}%</span>
                <span className="text-right tabular-nums text-ink-muted">{p.match.toFixed(1)}%</span>
                <span className="text-right font-semibold tabular-nums text-ink">{p.points.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials, Rationale & Latest Activity Summary (Balances column & eliminates empty bottom-left) */}
        <div className="rounded-[12px] border border-outline-variant/60 bg-surface-container-low/40 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-[13px] font-semibold text-ink">Qualification & rubric context</h4>
            {onOpenActivity && (
              <button
                type="button"
                onClick={onOpenActivity}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{latestNote ? 'View notes & timeline' : 'Add recruiter note'}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
              <span>
                <strong className="font-medium text-ink">{candidate?.experience_years ?? 0} years</strong>
                {candidate?.seniority_level ? ` (${candidate.seniority_level})` : ''}
              </span>
            </span>
            {(candidate?.education_degree || candidate?.education_level) && (
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
                <span>{candidate.education_degree || candidate.education_level}</span>
              </span>
            )}
          </div>

          <p className="text-[13px] leading-relaxed text-ink-muted">
            {candidate.score_explanation || breakdown.formulaSummary || 'Each pillar score is multiplied by its configured weight to calculate the total.'}
          </p>

          {(latestNote || latestHistory) && (
            <div className="rounded-[8px] bg-surface-container px-3 py-2 text-[12px] text-ink-muted">
              {latestNote ? (
                <span>
                  <strong className="font-semibold text-ink">Latest note:</strong> {latestNote.content}
                </span>
              ) : (
                <span>
                  <strong className="font-semibold text-ink">Last update:</strong> Moved from {latestHistory.from_stage || 'New'} to {latestHistory.to_stage}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Instant Evidence, Matched Skills & Hiring Signals */}
      {hasSignals && (
        <aside className="space-y-4 rounded-[12px] border border-outline-variant/60 bg-surface-container-low/50 p-4 sm:p-5">
          {(matchedSkills.length > 0 || missingFromRequired.length > 0) && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[13px]">
                <h4 className="font-semibold text-ink">Skills snapshot</h4>
                {requiredSkills.length > 0 && (
                  <button
                    type="button"
                    onClick={onOpenSkills}
                    className="text-[12px] font-semibold tabular-nums text-primary hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded"
                  >
                    {requiredSkills.length - missingFromRequired.length}/{requiredSkills.length} required
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {matchedSkills.slice(0, 8).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-success-container/75 px-2.5 py-0.5 text-[12px] font-medium text-on-success-container"
                  >
                    {skill}
                  </span>
                ))}
                {missingFromRequired.slice(0, 4).map((skill) => (
                  <span
                    key={`missing-${skill}`}
                    className="rounded-full bg-warning-container/60 px-2.5 py-0.5 text-[12px] font-medium text-on-warning-container"
                    title="Required skill not found"
                  >
                    Missing: {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {insights.strengths.length > 0 && (
            <div className={matchedSkills.length > 0 || missingFromRequired.length > 0 ? 'border-t border-outline-variant/50 pt-4' : ''}>
              <h4 className="text-[13px] font-semibold text-ink">Strengths</h4>
              <ul className="mt-2 space-y-2 text-[13px] leading-relaxed text-ink-muted">
                {insights.strengths.map((str) => (
                  <li key={str} className="flex items-start gap-2">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                    <span className="text-ink">{str}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {insights.gaps.length > 0 && (
            <div className={(insights.strengths.length > 0 || matchedSkills.length > 0 || missingFromRequired.length > 0) ? 'border-t border-outline-variant/50 pt-4' : ''}>
              <h4 className="text-[13px] font-semibold text-ink">Gaps to review</h4>
              <ul className="mt-2 space-y-2 text-[13px] leading-relaxed text-ink-muted">
                {insights.gaps.map((gap) => (
                  <li key={gap} className="flex items-start gap-2">
                    <AlertCircle className="mt-1 h-3.5 w-3.5 shrink-0 text-warning" aria-hidden="true" />
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
