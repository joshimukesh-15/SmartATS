import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Drawer, EmptyState, Button } from '../../../components/ui';
import { STAGES, normalizeStage, displayName } from '../constants';
import ProfilePanel from '../components/ProfilePanel';
import { computeBreakdown } from '../../../lib/score';

const STAGE_DOT_MAP = {
  New: 'bg-ink-subtle',
  Reviewing: 'bg-info',
  Interviewing: 'bg-primary',
  Offer: 'bg-warning',
  Hired: 'bg-success',
  Rejected: 'bg-error',
};

export default function BoardView({
  candidates = [],
  activeJob,
  selection,
  workflow,
}) {
  const navigate = useNavigate();
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Group candidates into stages
  const columns = useMemo(() => {
    const grouped = Object.fromEntries(STAGES.map((s) => [s, []]));
    candidates.forEach((cand) => {
      const st = normalizeStage(cand.review_stage);
      if (grouped[st]) {
        grouped[st].push(cand);
      } else {
        grouped.New.push(cand);
      }
    });
    return grouped;
  }, [candidates]);

  const activeCandidate = useMemo(() => {
    if (!selectedCardId) return selection?.selectedCandidate || null;
    return candidates.find(
      (c) => String(c.application_id ?? c.id ?? c.candidate_id) === String(selectedCardId)
    ) || null;
  }, [candidates, selectedCardId, selection?.selectedCandidate]);

  const handleCardClick = (cand) => {
    const id = cand.application_id ?? cand.id ?? cand.candidate_id;
    setSelectedCardId(id);
    selection?.setSelectedCandidateId?.(id);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Board Header for Tests & Clarity */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-[18px] font-semibold tracking-tight text-ink">Pipeline Board</h2>
            <span className="text-[13px] text-ink-subtle">·</span>
            <span className="text-[13px] text-ink-muted tabular-nums">
              {candidates.length} {candidates.length === 1 ? 'candidate' : 'candidates'}
            </span>
          </div>
          <p className="text-[13px] text-ink-muted">
            Inspect and move candidates across hiring stages for {activeJob?.title || 'selected role'}.
          </p>
        </div>
      </div>

      {/* When zero candidates in board view */}
      {candidates.length === 0 ? (
        <div className="flex min-h-[360px] items-center justify-center rounded-[14px] border border-dashed border-line bg-surface p-8">
          <EmptyState
            title="No candidates in pipeline"
            description="Upload resumes for this job opening to track candidates through your hiring stages."
            action={<Button onClick={() => navigate('/studio/upload')}>Upload resumes</Button>}
          />
        </div>
      ) : (
        /* 6 Stage Columns: fits desktop cleanly and scrolls on narrower screens */
        <div className="w-full overflow-x-auto pb-4">
          <div className="flex gap-3">
            {STAGES.map((stage) => {
              const stageList = columns[stage] || [];
              const dotColor = STAGE_DOT_MAP[stage] || 'bg-ink-muted';

              return (
                <div
                  key={stage}
                  className="flex w-[240px] shrink-0 xl:w-auto xl:min-w-[164px] xl:flex-1 flex-col rounded-[14px] border border-outline-variant bg-surface-container-low p-2.5"
                >
                {/* Column Header */}
                <div className="mb-3 flex items-center justify-between border-b border-outline-variant/60 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-[2px] ${dotColor}`} />
                    <span className="text-[14px] font-semibold text-ink">{stage}</span>
                  </div>
                  <span className="rounded-[8px] bg-surface-container px-2 py-0.5 text-[13px] font-semibold tabular-nums text-ink-muted">
                    {stageList.length}
                  </span>
                </div>

                {/* Cards List */}
                <div className="flex-1 space-y-2.5 overflow-y-auto min-h-[140px]">
                  {stageList.length === 0 ? (
                    <div className="flex h-24 items-center justify-center rounded-[12px] border border-dashed border-outline-variant text-center text-[13px] text-ink-muted">
                      No candidates
                    </div>
                  ) : (
                    stageList.map((cand) => {
                      const matchPercent = Math.round(Number(cand.final_score ?? 0));
                      const years = cand.experience_years;
                      const id = cand.application_id ?? cand.id ?? cand.candidate_id;
                      const cleanName = displayName(cand.candidate_name);

                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleCardClick(cand)}
                          className="w-full text-left group cursor-pointer rounded-[12px] border border-outline-variant/50 bg-surface-container-lowest p-3 transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          <div className="flex items-start gap-2.5">
                            <Avatar name={cleanName} size="sm" />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-[14px] font-semibold text-ink group-hover:text-primary">
                                {cleanName}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[13px] text-ink-muted">
                                <span className="font-semibold tabular-nums text-ink">
                                  {matchPercent}% match
                                </span>
                                {years !== undefined && (
                                  <>
                                    <span className="text-ink-subtle">·</span>
                                    <span className="tabular-nums">{years} yrs</span>
                                  </>
                                )}
                                {cand.seniority_level && (
                                  <>
                                    <span className="text-ink-subtle">·</span>
                                    <span className="truncate">{cand.seniority_level}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          {cand.matched_skills && cand.matched_skills.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1">
                              {cand.matched_skills.slice(0, 2).map((sk) => (
                                <span
                                  key={sk}
                                  className="rounded-[6px] bg-surface-container px-1.5 py-0.5 text-[13px] text-ink-muted"
                                >
                                  {sk}
                                </span>
                              ))}
                              {cand.matched_skills.length > 2 && (
                                <span className="text-[13px] text-ink-muted">
                                  +{cand.matched_skills.length - 2}
                                </span>
                              )}
                            </div>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
          </div>
        </div>
      )}

      {/* Slide-over Profile Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        title={activeCandidate ? `${activeCandidate.candidate_name} — Dossier` : 'Candidate Dossier'}
        side="right"
        size="lg"
      >
        {activeCandidate && (
          <ProfilePanel
            candidate={activeCandidate}
            activeJob={activeJob}
            breakdown={computeBreakdown(activeCandidate, activeJob || {})}
            selectedIndex={candidates.indexOf(activeCandidate)}
            compared={selection?.selectedForCompare?.includes(activeCandidate.application_id ?? activeCandidate.id)}
            onToggleCompare={() => selection?.handleToggleCompare?.(activeCandidate.application_id ?? activeCandidate.id)}
            workflow={workflow}
          />
        )}
      </Drawer>
    </div>
  );
}
