# Unslop Chart — SmartATS Studio

- **Stack**: React 19, Vite 8, Tailwind CSS v4, TanStack Query, Lucide React (`frontend/`); FastAPI (`backend/`)
- **Platforms**: `web`
- **Style**: `editorial + enterprise workbench on web, 2026-12-06`
- **Brand Color**: `ui-ux-pro-max` Architecture / Minimalist Swiss — Pure White (`#FFFFFF`) main, Alabaster (`#FAFAFA` sidebar, `#E5E5E5` borders), Minimal Obsidian Noir (`#171717` CTAs & ink), and Burnished Satin Brass combined accent (`#A16207` / `#854D0E` on `#FAF6EA` light, `#D4A74A` / `#F5D882` on `#0A0A0A` / `#261E0F` dark) — zero blue, green, red, emerald, or violet.
- **Typography**: `Geist` & `Geist Mono`, tabular numerals (`tabular-nums`) for scores and pipeline counts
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
