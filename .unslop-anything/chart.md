# Unslop Chart — SmartATS Studio

- **Stack**: React 19, Vite 8, Tailwind CSS v4, TanStack Query, Lucide React (`frontend/`); FastAPI (`backend/`)
- **Platforms**: `web`
- **Style**: `editorial + enterprise workbench on web, 2026-12-06`
- **Brand Color**: Architectural Pure White (`#FFFFFF`), Soft Pearl Zinc (`#F7F7F8` sidebar, `#E4E4E7` borders), Obsidian Ink (`#18181B`), and Warm Bronze-Pewter combined accent (`#6E5644` / `#594435` light, `#C9B5A3` on `#09090B` / `#18181B` dark) — zero blue, green, red, emerald, or violet.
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
