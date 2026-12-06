import { useMemo, useState } from 'react';
import { Check, Minus } from 'lucide-react';
import ProfileHeader from './ProfileHeader';
import PipelineStepper from './PipelineStepper';
import ScoreCard from './ScoreCard';
import ActivityTab from '../tabs/ActivityTab';
import { normalizeStage, displayName } from '../constants';

function computeInsights(candidate, breakdown) {
  const strengths = [];
  const gaps = [];

  const parts = [
    { name: 'Skills covered', score: breakdown.skillsCoveredPercent },
    { name: 'Text match', score: breakdown.textMatchPercent },
    { name: 'Experience', score: breakdown.experiencePercent },
    { name: 'Education', score: breakdown.educationPercent },
  ];

  parts.forEach((p) => {
    if (typeof p.score === 'number' && p.score >= 80) {
      strengths.push(`${p.name} is a strong match at ${p.score.toFixed(0)}%`);
    } else if (typeof p.score === 'number' && p.score < 40 && p.score >= 0) {
      gaps.push(`${p.name} is low at ${p.score.toFixed(1)}%, worth checking in interview`);
    }
  });

  if (candidate?.strengths?.length) {
    candidate.strengths.forEach((s) => {
      if (!strengths.includes(s)) strengths.push(s);
    });
  }

  if (candidate?.gaps?.length) {
    candidate.gaps.forEach((g) => {
      if (!gaps.includes(g)) gaps.push(g);
    });
  }

  return { strengths, gaps };
}

export default function ProfilePanel({
  candidate,
  activeJob,
  breakdown,
  selectedIndex,
  safeSelectedIndex,
  compared,
  onToggleCompare,
  workflow,
  stageWorkflow,
}) {
  const effectiveWorkflow = workflow || stageWorkflow || {};
  const [tab, setTab] = useState('evaluation');
  const currentStage = normalizeStage(candidate?.review_stage);
  const name = displayName(candidate?.candidate_name);
  const rank = candidate?.rank || (selectedIndex != null ? selectedIndex + 1 : (safeSelectedIndex != null ? safeSelectedIndex + 1 : 1));

  const matchedSkills = candidate.matched_skills || [];
  const requiredSkills = activeJob?.required_skills || [];
  const insights = useMemo(() => computeInsights(candidate, breakdown), [candidate, breakdown]);

  const experienceYears = candidate.experience_years ?? 0;
  const seniority = candidate.seniority_level ? `, ${candidate.seniority_level}` : '';
  const experienceText = `${experienceYears} years${seniority}`;
  const emailText = candidate.candidate_email || 'No email on file';

  const parts = [
    {
      name: 'Skills covered',
      weight: Math.round((breakdown.weightSkills || 0.4) * 100),
      match: Number(breakdown.skillsCoveredPercent || 0),
      points: Number(breakdown.skillsCoveredPoints || 0),
      dotClass: 'bg-champagne',
      barClass: 'bg-champagne',
    },
    {
      name: 'Text match',
      weight: Math.round((breakdown.weightText || 0.2) * 100),
      match: Number(breakdown.textMatchPercent || 0),
      points: Number(breakdown.textMatchPoints || 0),
      dotClass: 'bg-[#737373] dark:bg-[#52525B]',
      barClass: 'bg-[#737373] dark:bg-[#52525B]',
    },
    {
      name: 'Experience',
      weight: Math.round((breakdown.weightExperience || 0.25) * 100),
      match: Number(breakdown.experiencePercent || 0),
      points: Number(breakdown.experiencePoints || 0),
      dotClass: 'bg-primary',
      barClass: 'bg-primary',
    },
    {
      name: 'Education',
      weight: Math.round((breakdown.weightEducation || 0.15) * 100),
      match: Number(breakdown.educationPercent || 0),
      points: Number(breakdown.educationPoints || 0),
      dotClass: 'bg-[#E5E5E5] dark:bg-[#262626]',
      barClass: 'bg-[#E5E5E5] dark:bg-[#262626]',
    },
  ];

  return (
    <section className="flex min-w-0 flex-col" aria-live="polite" aria-label={`${name} candidate profile`}>
      <ProfileHeader
        candidate={candidate}
        name={name}
        rank={rank}
        currentStage={currentStage}
        experienceText={experienceText}
        emailText={emailText}
        compared={compared}
        onToggleCompare={onToggleCompare}
      />

      <PipelineStepper
        currentStage={currentStage}
        workflow={effectiveWorkflow}
      />

      <div className="flex gap-1 border-b border-outline-variant/60 px-5 sm:px-6 bg-surface-container-lowest" role="tablist" aria-label="Dossier tabs">
        {['Evaluation', 'Skills', 'Activity'].map((tabName, idx, arr) => {
          const isSel = tab.toLowerCase() === tabName.toLowerCase();
          return (
            <button
              key={tabName}
              type="button"
              role="tab"
              aria-selected={isSel}
              tabIndex={isSel ? 0 : -1}
              onKeyDown={(e) => {
                let nextIdx = null;
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                  nextIdx = (idx + 1) % arr.length;
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                  nextIdx = (idx - 1 + arr.length) % arr.length;
                } else if (e.key === 'Home') {
                  nextIdx = 0;
                } else if (e.key === 'End') {
                  nextIdx = arr.length - 1;
                }
                if (nextIdx !== null) {
                  e.preventDefault();
                  setTab(arr[nextIdx].toLowerCase());
                  const tabElements = e.currentTarget.parentElement?.querySelectorAll('[role="tab"]');
                  tabElements?.[nextIdx]?.focus();
                }
              }}
              onClick={() => setTab(tabName.toLowerCase())}
              className={`-mb-px cursor-pointer border-b-2 px-3.5 py-2.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                isSel
                  ? 'border-primary text-ink font-semibold'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {tabName}
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-6">
        {tab === 'evaluation' && (
          <ScoreCard
            candidate={candidate}
            breakdown={breakdown}
            parts={parts}
            insights={insights}
            matchedSkills={matchedSkills}
            requiredSkills={requiredSkills}
            onOpenActivity={() => setTab('activity')}
            onOpenSkills={() => setTab('skills')}
          />
        )}

        {tab === 'skills' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              <div>
                <h3 className="text-[16px] font-semibold text-ink">Required skills</h3>
                <p className="mt-0.5 text-[13px] text-ink-muted">
                  Found by matching the resume against the job requirements.
                </p>
              </div>
              {requiredSkills.length ? (
                <ul className="divide-y divide-outline-variant/50 rounded-[12px] border border-outline-variant/60 bg-surface-container-low/40 px-4 text-[13px] text-ink">
                  {requiredSkills.map((skill) => {
                    const matched = matchedSkills.some((s) => s.toLowerCase().trim() === skill.toLowerCase().trim());
                    return (
                      <li
                        key={skill}
                        className="flex items-center justify-between gap-3 py-2.5"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          {matched ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                          ) : (
                            <Minus className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
                          )}
                          {skill}
                        </span>
                        {matched ? (
                          <span className="font-semibold text-primary">Found in resume</span>
                        ) : (
                          <span className="font-medium text-ink-muted">Missing</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <span className="text-[13px] text-ink-muted">No required skills were defined for this job.</span>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-[16px] font-semibold text-ink">Matched on the resume</h3>
                <p className="mt-0.5 text-[13px] text-ink-muted">Skills explicitly recognized in the candidate profile.</p>
              </div>
              {matchedSkills.length ? (
                <div className="flex flex-wrap gap-2">
                  {matchedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-secondary-container/70 px-3 py-1 text-[12px] font-medium text-on-secondary-container"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-[13px] text-ink-muted">No skills were recognized on the resume.</span>
              )}
            </div>
          </div>
        )}

        {tab === 'activity' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">Notes and activity</h3>
              <p className="mt-0.5 text-[13px] text-ink-muted">Newest first.</p>
            </div>
            <ActivityTab candidate={candidate} stageWorkflow={effectiveWorkflow} />
          </div>
        )}
      </div>
    </section>
  );
}
