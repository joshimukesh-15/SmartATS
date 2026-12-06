import { DEFAULT_WEIGHTS } from '../../lib/constants';

export const STAGES = ['New', 'Reviewing', 'Interviewing', 'Offer', 'Hired', 'Rejected'];

export function normalizeStage(stage) {
  if (!stage) return 'New';
  if (stage === 'Interview') return 'Interviewing';
  const match = STAGES.find((s) => s.toLowerCase() === String(stage).toLowerCase());
  return match || 'New';
}

/**
 * Strips raw filenames, file extensions, and generic phrases like "Resume Updated"
 * to return a clean human candidate display name.
 */
export function displayName(name) {
  if (!name || typeof name !== 'string') return 'Candidate';
  let clean = name.trim();
  // Strip common file extensions (.pdf, .docx, .doc, .rtf, .txt, .odt)
  clean = clean.replace(/\.(pdf|docx?|txt|rtf|odt)$/i, '');
  // Replace underscores and multiple dashes with spaces first so word boundaries work
  clean = clean.replace(/[-_]+/g, ' ');
  // Strip phrases like "Resume Updated", "Resume", "Updated", "CV" case-insensitively
  clean = clean.replace(/\b(resume\s+updated|updated\s+resume|resume|updated|cv|curriculum\s+vitae)\b/gi, '');
  // Remove leading numbers, dates, hashes or symbols (e.g. "12345 ", "2024 ", "#1 ")
  clean = clean.replace(/^[0-9#\s.]+/, '');
  // Collapse whitespace
  clean = clean.replace(/\s+/g, ' ').trim();
  if (!clean) return 'Candidate';
  // If the string is all lowercase, convert to Title Case
  if (clean === clean.toLowerCase()) {
    clean = clean.replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return clean;
}

export const STAGE_CONFIG = {
  New: {
    label: 'New',
    variant: 'default',
    color: 'ink',
    badge: 'bg-surface-container text-ink-muted border border-outline-variant/60',
    dot: 'bg-ink-subtle',
    accent: 'border-ink-muted/30',
  },
  Reviewing: {
    label: 'Reviewing',
    variant: 'default',
    color: 'tertiary',
    badge: 'bg-tertiary-container text-on-tertiary-container font-medium border border-transparent',
    dot: 'bg-tertiary',
    accent: 'border-tertiary',
  },
  Interviewing: {
    label: 'Interviewing',
    variant: 'primary',
    color: 'primary',
    badge: 'bg-primary-container text-on-primary-container font-semibold border border-transparent',
    dot: 'bg-primary',
    accent: 'border-primary',
  },
  Interview: {
    label: 'Interviewing',
    variant: 'primary',
    color: 'primary',
    badge: 'bg-primary-container text-on-primary-container font-semibold border border-transparent',
    dot: 'bg-primary',
    accent: 'border-primary',
  },
  Offer: {
    label: 'Offer',
    variant: 'warning',
    color: 'warning',
    badge: 'bg-warning-container text-on-warning-container font-semibold border border-transparent',
    dot: 'bg-warning',
    accent: 'border-warning',
  },
  Hired: {
    label: 'Hired',
    variant: 'success',
    color: 'success',
    badge: 'bg-success-container text-on-success-container font-semibold border border-transparent',
    dot: 'bg-success',
    accent: 'border-success',
  },
  Rejected: {
    label: 'Rejected',
    variant: 'danger',
    color: 'danger',
    badge: 'bg-error-container text-on-error-container line-through border border-transparent',
    dot: 'bg-error',
    accent: 'border-error',
  },
};

export function getStageConfig(stage) {
  return STAGE_CONFIG[stage] || STAGE_CONFIG.New;
}

export { DEFAULT_WEIGHTS };
