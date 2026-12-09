# Objective: Add and solve the distinct UASLP Física A exam problems in `docs/` as a new section in `index.html`.
# Branch: `feat/uaslp-exam-problems` | Delivery strategy: `ask-on-risk` | Authored-line forecast: >400 (initial estimate ≈1,500 additions) | Test runner: no dedicated runner; validate inline JavaScript and rendered data.

## Specs

### S1 — Problems from the supplied exams
User request: "Utiliza las imagenes de @docs/ para que añadas nuevos problemas, resuelvelos como lo has hecho con los otros."
Acceptance: Add every distinct, legible problem from the 13 supplied scans to a dedicated UASLP exam section. Preserve the exam/problem source in each title or statement. Exclude exact duplicate scans/problems (`reg1`/`reg6`, `reg8`/`tit1`, and `reg2` P2/`reg3` P6) rather than creating duplicate cards; retain distinct variants even when they share a topic. Ignore student handwriting and marks. Do not invent unreadable values.
Checks: Confirm the 66-card source inventory, unique exercise IDs, complete card fields, and source/duplicate mapping.

### S2 — Worked solutions and diagrams
User request: "resuelvelos como lo has hecho con los otros."
Acceptance: Follow the existing `exercises` card structure in `index.html`; each card has a faithful problem statement, a useful tip, a step-by-step solution, and a final answer. Add diagrams for source figures when they materially help; every referenced diagram resolves to a registered SVG. Show assumptions only when necessary and state them explicitly.
Checks: JavaScript syntax; per-card structural validation; manually check arithmetic, units, directions, signs, and final answers.

### S3 — Video suggestions
User request: "recuerda que te puede apoyar de notebook lm para encontrar la lista de videos que pueden ser sugeridos."
Acceptance: Use relevant video sources from NotebookLM only when their original direct YouTube URLs are retrieved and verified. Do not invent URLs, use search-result pages, or attach a merely topical video where no matching source exists.
Checks: Every added video URL is a verified direct `youtube.com/watch?v=` source; otherwise leave the optional video list empty.

## Tasks
- T1 — S1–S3: Add vector, kinematics, and projectile exam cards with worked solutions and any source-backed diagrams/videos; route: inline; status: complete; commit: pending.
- T2 — S1–S3: Add force, equilibrium, circular-motion, pulley, and friction exam cards with worked solutions and any source-backed diagrams/videos; route: inline; status: pending; commit: pending.
- T3 — S1–S3: Add work, energy, power, and spring exam cards with worked solutions and any source-backed diagrams/videos; route: inline; status: pending; commit: pending.
- T4 — S1–S3: Add momentum and collision exam cards with worked solutions and any source-backed diagrams/videos; route: inline; status: pending; commit: pending.
- T5 — S1–S3: Validate the complete inventory, exercise IDs/fields, diagrams, verified video URLs, inline JavaScript, and rendered section; route: inline; status: pending; commit: pending.

## Log

### L1 — Original request
Utiliza las imagenes de @docs/ para que añadas nuevos problemas, resuelvelos como lo has hecho con los otros.
recuerda que te puede apoyar de notebook lm para encontrar la lista de videos que pueden ser sugeridos.

### L2 — Exploration and scope
The 13 scans contain 66 distinct problem statements after excluding the exact duplicate exam pairs and the repeated space-station problem. Existing exercise data and rendering live in `index.html`; cards are grouped by keys in `exercises`, diagrams use registered SVG generators, and video links are optional. `docs/` is pre-existing untracked user material and must not be staged or modified.

### L3 — NotebookLM video-source research
NotebookLM source retrieval verified direct URLs for relevant work/energy/power and momentum/collision videos. The broad “Videos FISICA” notebook has no matching sources for several requested topics; only attach links whose exact source title and URL are directly retrieved. Risk: item 6 (authored numerical solutions need independent correctness review; no existing automated physics-answer oracle).

### L4 — T1 started
T1 is in progress on the feature branch. Source scans are transcribed; exact duplicates are excluded, and all original `docs/` files remain untouched.

### L5 — T1 verified
Added 30 vector, kinematics, and projectile cards. Structural smoke check passed: 30 new cards, all required fields and nonempty steps, unique IDs, all referenced diagrams registered, and all 115 pre-existing cards unchanged. Inline JavaScript syntax and `git diff --check` passed. Thirteen independent numerical spot checks passed. Risk: item 6 (numerical worked solutions have no existing automated correctness oracle); one feature-level independent verification remains planned.
