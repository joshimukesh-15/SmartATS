import { ArrowRight, Check } from 'lucide-react';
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
  const progressStages = PIPELINE_STAGES.filter((s) => s.id !== 'Rejected');
  const rejectStage = PIPELINE_STAGES.find((s) => s.id === 'Rejected');
  const isRejected = normalizedStage === 'Rejected';
  const isHired = normalizedStage === 'Hired';

  const currentProgressIdx = progressStages.findIndex((s) => s.id === normalizedStage);
  const nextStage =
    !isRejected && currentProgressIdx >= 0 && currentProgressIdx < progressStages.length - 1
      ? progressStages[currentProgressIdx + 1]
      : null;

  return (
    <div className="border-b border-outline-variant/60 bg-surface-container-low/45 px-5 py-3 sm:px-6 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-[13px] font-semibold text-ink-muted">
            Pipeline
          </h3>
          {isHired && (
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-success">
              <span aria-hidden="true">·</span>
              <span>Hiring complete</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {nextStage && workflow?.handleStageButtonClick && (
            <button
              type="button"
              onClick={() => workflow.handleStageButtonClick(nextStage.id)}
              disabled={workflow.isUpdatingStage}
              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-[8px] bg-primary-container px-3 py-1 text-[12px] font-semibold text-on-primary-container transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span>Advance to {nextStage.label}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          {rejectStage && (
            <button
              key={rejectStage.id}
              type="button"
              aria-current={isRejected ? 'step' : undefined}
              onClick={() => workflow.handleStageButtonClick(rejectStage.id)}
              disabled={workflow.isUpdatingStage}
              className={`min-h-[32px] cursor-pointer rounded-[8px] px-3 py-1 text-[12px] font-medium whitespace-nowrap transition-colors motion-reduce:transition-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-primary ${
                isRejected
                  ? 'bg-error-container text-on-error-container font-semibold'
                  : 'border border-outline-variant/70 bg-surface-container-lowest text-error hover:bg-error-container/60 hover:text-on-error-container'
              }`}
            >
              {isRejected ? 'Rejected' : rejectStage.label}
            </button>
          )}
        </div>
      </div>

      {/* Full-width connected progression track with explicit checkmarks including Hired */}
      <div
        className="grid grid-cols-2 sm:grid-cols-5 items-center rounded-[12px] border border-outline-variant/60 bg-surface-container-lowest p-1 gap-1"
        role="group"
        aria-label="Hiring stages"
      >
        {progressStages.map(({ id, label }, idx) => {
          const isCur = id === normalizedStage;
          const isDone = showPositiveHistory && currentStageIndex > idx;
          const showCheck = isDone || (isCur && id === 'Hired');
          const activeStageClasses =
            id === 'Hired'
              ? 'bg-success text-on-success font-semibold'
              : id === 'Offer'
                ? 'bg-warning-container text-on-warning-container font-semibold'
                : id === 'Reviewing'
                  ? 'bg-info-container text-on-info-container font-semibold'
                  : id === 'Interviewing'
                    ? 'bg-primary-container text-on-primary-container font-semibold'
                    : 'bg-surface-container text-ink font-semibold';

          return (
            <button
              key={id}
              type="button"
              aria-current={isCur ? 'step' : undefined}
              onClick={() => workflow.handleStageButtonClick(id)}
              disabled={workflow.isUpdatingStage}
              className={`flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors motion-reduce:transition-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-primary ${
                isCur
                  ? activeStageClasses
                  : isDone
                    ? 'text-ink hover:bg-surface-container'
                    : 'text-ink-muted hover:bg-surface-container hover:text-ink'
              }`}
            >
              {showCheck && (
                <Check
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isCur && id === 'Hired' ? 'text-on-success' : 'text-success'
                  }`}
                  aria-hidden="true"
                />
              )}
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Inline note row with input, Cancel, and Confirm */}
      {workflow.showTransitionPrompt && (
        <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-[12px] border border-outline-variant/60 bg-surface-container-lowest p-3">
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
