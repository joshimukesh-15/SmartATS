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
    <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/60 bg-surface/95 py-2.5 backdrop-blur-md">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container text-[14px] font-semibold">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-[20px] font-semibold tracking-[-0.02em] text-ink">{cleanName}</h2>
            <span
              className={`rounded-[8px] px-2 py-0.5 text-[12px] font-semibold shrink-0 ${
                Number(rank) === 1
                  ? 'rank-1-pill'
                  : 'bg-surface-container text-ink'
              }`}
            >
              Rank #{rank}
            </span>
            <StatusBadge status={currentStage} size="sm" />
          </div>
          <div className="truncate text-[13px] text-ink-muted">
            {experienceText} · {emailText}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {candidate.application_id && (
          <>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Eye className="h-3.5 w-3.5" />}
              onClick={() => previewResumeFile(candidate.application_id)}
            >
              Preview
            </Button>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Download className="h-3.5 w-3.5" />}
              onClick={() => downloadResumeFile(candidate.application_id, `${cleanName}_Resume.pdf`)}
            >
              Download
            </Button>
          </>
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
