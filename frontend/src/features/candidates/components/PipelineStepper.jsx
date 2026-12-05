import { Check } from 'lucide-react';
import { Button } from '../../../components/ui';
import { normalizeStage } from '../constants';

const PIPELINE_STAGES = [
  { id: 'New', label: 'New' },
  { id: 'Reviewing', label: 'Reviewing' },
  { id: 'Interviewing', label: 'Interviewing' },
  { id: 'Offer', label: 'Offer' },
  { id: 'Hired', label: 'Hired' },
  { id: 'Rejected', label: 'Reject' },
];

export default function PipelineStepper({
  currentStage,
  workflow,
}) {
  const normalizedStage = normalizeStage(currentStage);
  const currentStageIndex = PIPELINE_STAGES.findIndex((s) => s.id === normalizedStage);

  const showPositiveHistory = normalizedStage !== 'Rejected';

  return (
    <div className="rounded-[16px] border border-outline-variant/60 bg-surface-container-low p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[16px] font-semibold text-ink">Pipeline</h3>
        <p className="text-[12px] text-ink-muted">
          Pick the next stage. Add an optional note before confirming.
        </p>
      </div>

      {/* Single-row natural-width stage selector */}
      <div className="flex flex-wrap items-center gap-1.5 py-0.5">
        {PIPELINE_STAGES.map(({ id, label }, idx) => {
          const isCur = id === normalizedStage;
          const isDone = showPositiveHistory && currentStageIndex > idx && id !== 'Rejected';
          const isReject = id === 'Rejected';

          return (
            <button
              key={id}
              type="button"
              onClick={() => workflow.handleStageButtonClick(id)}
              disabled={workflow.isUpdatingStage}
              className={`flex cursor-pointer items-center justify-center gap-1 rounded-[8px] px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors motion-reduce:transition-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-primary ${
                isCur
                  ? isReject
                    ? 'bg-error-container text-on-error-container font-semibold'
                    : 'bg-secondary-container text-on-secondary-container font-semibold'
                  : isDone
                  ? 'bg-surface-container-lowest border border-outline-variant/60 text-ink hover:bg-surface-container'
                  : isReject
                  ? 'bg-surface-container-lowest border border-outline-variant/60 text-error hover:bg-error-container/60 hover:text-on-error-container'
                  : 'bg-surface-container-lowest border border-outline-variant/60 text-ink-muted hover:bg-surface-container hover:text-ink'
              }`}
            >
              {isDone && <Check className="h-3.5 w-3.5 text-primary shrink-0" />}
              <span>{isCur && isReject ? 'Rejected' : label}</span>
            </button>
          );
        })}
      </div>

      {/* Inline note row with input, Cancel, and Confirm */}
      {workflow.showTransitionPrompt && (
        <div className="mt-4 flex flex-wrap items-center gap-2.5 rounded-[12px] bg-surface-container p-3.5">
          <span className="text-[13px] font-semibold text-ink">Move to {workflow.targetStage}</span>
          <input
            id="ni"
            value={workflow.transitionNote}
            onChange={(event) => workflow.setTransitionNote(event.target.value)}
            placeholder="Optional note"
            aria-label="Transition note"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                if (e.isComposing || e.keyCode === 229) return;
                e.preventDefault();
                workflow.handleConfirmStageUpdate();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                workflow.handleCancelTransition();
              }
            }}
            className="min-w-[200px] flex-1 rounded-[8px] border border-outline bg-surface-container-lowest px-3 py-1.5 text-[13px] text-ink placeholder:text-ink-muted focus:border-primary focus-visible:outline-2 focus-visible:outline-primary"
          />
          <Button variant="secondary" size="sm" id="cx" onClick={workflow.handleCancelTransition}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            id="ok"
            onClick={workflow.handleConfirmStageUpdate}
            loading={workflow.isUpdatingStage}
          >
            Confirm
          </Button>
        </div>
      )}
    </div>
  );
}
