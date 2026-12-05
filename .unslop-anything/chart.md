# Unslop Chart — SmartATS Studio

- **Stack**: React 19, Vite 8, Tailwind CSS v4, TanStack Query, Lucide React (`frontend/`); FastAPI (`backend/`)
- **Platforms**: `web`
- **Style**: `material-you on web, 2026-12-05`
- **Brand Color**: Pine Green (`#1f6b3a`) — seeded M3 tonal palette in light and dark modes (`primary`, `primary-container`, `secondary-container`, `tertiary`, `surface-container-lowest..highest`, `outline*`, `error*`)
- **Typography**: `Mona Sans` UI sans-serif & `Geist Mono` monospace/shortcuts, tabular numerals (`tabular-nums`) for scores and pipeline counts
- **Top Tasks**:
  1. Screen and rank applicants across the four-pillar scorecard (`/studio/candidates`)
  2. Move candidates through the 6-stage hiring pipeline (`New -> Reviewing -> Interviewing -> Offer -> Hired / Rejected`) with confirmation notes
  3. Create job openings and inspect required competencies (`/studio/jobs`)
  4. Batch-upload PDF/DOCX resumes with SHA-256 duplicate blocking (`/studio/upload`)
  5. Track pipeline funnel and skill-gap analytics (`/studio/overview`, `/studio/analytics`)
- **Accepted Waivers**:
  - Marketing landing page (`/`, `LandingPage.jsx`) intentionally excluded so its editorial landing design stays intact.
  - Pre-existing React Compiler (`oxlint` `preserve-manual-memoization` / `set-state-in-effect`) warnings outside the UI refactor were left untouched (`0` lint errors).
  - Compact `truncate` on narrow overview Top Candidates job title row and 375px stage sub-captions accepted to preserve single-row card alignment (`overflowCount: 0` across all viewports).
