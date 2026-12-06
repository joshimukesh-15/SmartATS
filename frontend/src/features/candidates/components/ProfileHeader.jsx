import { Eye, Download, GitCompare } from 'lucide-react';
import { Button, StatusBadge } from '../../../components/ui';
import { downloadResumeFile, previewResumeFile } from '../../../api/applications';
import { displayName } from '../constants';

function getInitials(name = '') {
  if (!name) return 'C';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'C';
  return parts.slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

export default function ProfileHeader({
  candidate,
  name,
  rank,
  currentStage,
  experienceText,
  emailText,
  compared,
  onToggleCompare,
}) {
  const cleanName = displayName(name || candidate?.candidate_name);
  const initials = getInitials(cleanName);

  return (
    <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/60 bg-surface-container-lowest/95 px-5 py-3.5 sm:px-6 backdrop-blur-md">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container text-[14px] font-semibold">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-[20px] font-semibold tracking-[-0.02em] text-ink">{cleanName}</h2>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold shrink-0 tabular-nums ${
                Number(rank) === 1
                  ? 'rank-1-pill'
                  : 'bg-surface-container text-ink'
              }`}
            >
              Rank #{rank}
            </span>
            <StatusBadge status={currentStage} size="sm" />
          </div>
          <div className="truncate text-[13px] text-ink-muted mt-0.5">
            {experienceText} · {emailText}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {candidate.application_id && (
          <div className="inline-flex items-center rounded-full border border-outline-variant/70 bg-surface-container-low p-0.5">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<Eye className="h-3.5 w-3.5" />}
              onClick={() => previewResumeFile(candidate.application_id)}
            >
              Preview
            </Button>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<Download className="h-3.5 w-3.5" />}
              onClick={() => downloadResumeFile(candidate.application_id, `${cleanName}_Resume.pdf`)}
            >
              Download
            </Button>
          </div>
        )}
        <Button
          variant={compared ? 'primary' : 'secondary'}
          size="sm"
          leftIcon={<GitCompare className="h-3.5 w-3.5" />}
          onClick={onToggleCompare}
        >
          {compared ? 'Remove comparison' : 'Add to compare'}
        </Button>
      </div>
    </div>
  );
}
