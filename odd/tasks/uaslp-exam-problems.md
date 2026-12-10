# Objective: Add and solve the distinct UASLP Física A exam problems in `docs/` as a new section in `index.html`.
# Branch: `feat/uaslp-exam-problems` | Delivery strategy: `ask-on-risk` | Authored-line forecast: >400 (initial estimate ≈1,500 additions) | Test runner: no dedicated runner; validate inline JavaScript and rendered data.

## Specs

### S1 — Problems from the supplied exams
User request: "Utiliza las imagenes de @docs/ para que añadas nuevos problemas, resuelvelos como lo has hecho con los otros."
Acceptance: Add the distinct, legible problems from the 13 supplied scans to a dedicated UASLP exam section. Preserve the exam/problem source in each title or statement. Exclude exact duplicate scans/problems (`reg1`/`reg6`, `reg8`/`tit1`, and `reg2` P2/`reg3` P6) rather than creating duplicate cards; retain distinct variants even when they share a topic. The user explicitly excluded `tit2.jpeg` P5 because no clearer image is available; do not add a placeholder or infer its data. Ignore student handwriting and marks.
Checks: Confirm 67 distinct source problems and the duplicate mapping, then verify the 66 cards remaining after the explicit exclusion, their unique IDs, and complete fields.

### S2 — Worked solutions and diagrams
User request: "resuelvelos como lo has hecho con los otros."
Acceptance: Follow the existing `exercises` card structure in `index.html`; each card has a faithful problem statement, a useful tip, a step-by-step solution, and a final answer. Add diagrams for source figures when they materially help; every referenced diagram resolves to a registered SVG. Show assumptions only when necessary and state them explicitly. UASLP card titles use the user's selected `Categoría + tema` format: a concise Spanish topic category, an em dash, and a concise problem-specific title, without repeated exam-name boilerplate. Render internal `reg`, `tit`, and `extra` IDs as readable exam labels without displaying the institution or changing stable IDs. Every implemented Título 2 card carries a warning that image quality may cause reading errors.
Checks: JavaScript syntax; per-card structural validation; manually check arithmetic, units, directions, signs, and final answers.

### S3 — Video suggestions
User request: "recuerda que te puede apoyar de notebook lm para encontrar la lista de videos que pueden ser sugeridos."
Acceptance: Use relevant video sources from NotebookLM only when their original direct YouTube URLs are retrieved and verified. Do not invent URLs, use search-result pages, or attach a merely topical video where no matching source exists.
Checks: Every added video URL is a verified direct `youtube.com/watch?v=` source; otherwise leave the optional video list empty.

### S4 — Exam group ordering
User request: "okey y ahora. solo necesito que ordenes los problemas. primero son los de extraordinario, luego los de titulo y luego los de regularización"
Acceptance: Display the UASLP problems in this order: Extraordinario, Título (`tit` IDs), then Regularización (`reg` IDs). Within each group, sort by exam number and problem number ascending. Preserve all stable IDs and card content.
Checks: Verify the rendered exercise sequence has the requested group order and numeric order within each group.

### S5 — Self-contained worked steps
User request: "por ultimo quiero que revise nuevamente los pasos y te asegures que no obvias cosas. tienen que ser más descriptivos para que cada paso se entienda sin necesidas se ir a investigar por mi cuenta que fue lo que hiciste."
Acceptance: Review all 66 implemented problems and expand their worked steps so a student can follow the physics reasoning without outside research. Explain the chosen principle/equation, relevant known values and assumptions, substitutions, sign/direction choices, units, intermediate results, and each requested subpart; retain correct answers and do not invent data for omitted tit2 P5.
Checks: Confirm every problem subpart is addressed by the steps and answer; check all numerical and directional conclusions independently.

## Tasks
- T1 — S1–S3: Add vector, kinematics, and projectile exam cards with worked solutions and any source-backed diagrams/videos; route: inline; status: complete; commit: `5de4c21`.
- T2 — S1–S3: Add force, equilibrium, circular-motion, pulley, and friction exam cards with worked solutions and any source-backed diagrams/videos; route: inline; status: complete (tit2 P5 explicitly omitted); commit: `a5be0d7`.
- T3 — S1–S3: Add work, energy, power, and spring exam cards with worked solutions and any source-backed diagrams/videos; route: inline; status: complete; commit: `80c038b`.
- T4 — S1–S3: Add momentum and collision exam cards with worked solutions and any source-backed diagrams/videos; route: inline; status: complete; commit: `6f07522`.
- T5 — S1–S3: Validate the complete inventory, exercise IDs/fields, diagrams, verified video URLs, inline JavaScript, and rendered section; route: inline; status: complete (66 cards after explicit P5 exclusion); commit: `b8682d9`.
- T6 — S2: Retitle the 66 implemented cards using the selected category-plus-topic format without changing IDs or problem content; route: inline; status: complete; commit: `601faab`.
- T7 — S2: Replace visible machine IDs with readable exam/problem labels while retaining the internal IDs; route: inline; status: complete; commit: `12abfcf`.
- T8 — S2: Omit tit2 P5 per user direction and add an image-quality warning to all six implemented Título 2 cards; route: inline; status: complete; commit: `153a842`.
- T9 — S4: Order UASLP exercise cards as Extraordinario, Título, then Regularización; preserve IDs and card content; route: inline; status: complete; commit: `28e6509`.
- T10 — S5: Expand vector, kinematics, and projectile solution steps (30 cards); route: inline; status: complete; commit: `672e87a`.
- T11 — S5: Expand dynamics, equilibrium, friction, work, energy, power, and spring solution steps (26 cards); route: inline; status: complete; commit: `672e87a`.
- T12 — S5: Expand momentum and collision solution steps (10 cards); route: inline; status: complete; commit: `672e87a`.
- T13 — S5: Independently audit all 66 revised solutions for omitted subparts, reasoning gaps, calculations, signs, units, and rendered/test integrity; route: delegated verifier + inline checks; status: complete; commit: `672e87a`.

## Log

### L1 — Original request
Utiliza las imagenes de @docs/ para que añadas nuevos problemas, resuelvelos como lo has hecho con los otros.
recuerda que te puede apoyar de notebook lm para encontrar la lista de videos que pueden ser sugeridos.

### L2 — Exploration and scope
The 13 scans contain 67 distinct problem statements after excluding the exact duplicate exam pairs and the repeated space-station problem. Existing exercise data and rendering live in `index.html`; cards are grouped by keys in `exercises`, diagrams use registered SVG generators, and video links are optional. `docs/` is pre-existing untracked user material and must not be staged or modified.

### L3 — NotebookLM video-source research
NotebookLM source retrieval verified direct URLs for relevant work/energy/power and momentum/collision videos. The broad “Videos FISICA” notebook has no matching sources for several requested topics; only attach links whose exact source title and URL are directly retrieved. Risk: item 6 (authored numerical solutions need independent correctness review; no existing automated physics-answer oracle).

### L4 — T1 started
T1 is in progress on the feature branch. Source scans are transcribed; exact duplicates are excluded, and all original `docs/` files remain untouched.

### L5 — T1 verified
Added 30 vector, kinematics, and projectile cards. Structural smoke check passed: 30 new cards, all required fields and nonempty steps, unique IDs, all referenced diagrams registered, and all 115 pre-existing cards unchanged. Inline JavaScript syntax and `git diff --check` passed. Thirteen independent numerical spot checks passed. Risk: item 6 (numerical worked solutions have no existing automated correctness oracle); one feature-level independent verification remains planned.

### L6 — T1 work-unit commit
Committed the first 30 cards, their nine schematic SVGs, and the feature task document as `5de4c21` (`feat: add UASLP vector and motion exercises`). The 517-line commit is larger than the advisory 400-line planning heuristic because the coherent T1 scope contains 30 complete worked cards.

### L7 — Native assessment limitation and T2 start
RDD is globally enabled. `gentle-ai review assess --cwd . --agent opencode --base-ref main --committed-only --json` exited nonzero with `unassessable` because the 13 user-supplied `docs/*.jpeg` files are untracked. The exact STATUS returned `collect/intended_untracked_selection_required`; its named capture operation `external.select_intended_untracked` is not available in this runtime. No review was started and no PASS is claimed. Preserve `docs/` as source-only and continue independent authorized work; retry no review lifecycle from prose. T2 is now in progress.

### L8 — Inventory count correction
Recounted the unique exam/problem pairs directly from the transcribed lists: the correct total is 67, not 66. The earlier exploration summary undercounted by one; the exact duplicate scan pairs and repeated station problem are still excluded.

### L9 — T2 verified and blocked on one source figure
Added 16 force, equilibrium, circular-motion, pulley, and friction cards. Structural smoke check passed: 46 total new cards, unique IDs, all required fields/steps, registered diagrams, verified direct video URL shapes, and all 115 original cards unchanged. Inline JavaScript syntax, `git diff --check`, and 18 numerical spot checks passed. `tit2.jpeg` P5 remains omitted: its force labels/directions cannot be read confidently, so no values are invented. Risk: item 6; feature-level independent verification remains planned.

### L10 — T2 work-unit commit and native assessment
Committed the 16 verified T2 cards and task evidence as `a5be0d7` (`feat: add UASLP force and friction exercises`). Native assessment with `--untracked-scope=exclude` and the provider-issued inventory digest succeeded: risk `medium`, `review_due: false`, reason `under_budget` for the committed range from `main`. No review lifecycle was started.

### L11 — T3 started
T3 is in progress on the feature branch. T2 remains partial only for the unreadable `tit2.jpeg` P5 force diagram; other independent exercise groups continue.

### L12 — T3 verified
Added 10 work, energy, power, and spring cards. Structural smoke check passed: 56 total new cards, unique IDs, all required fields/steps, registered diagrams, valid direct video URL shapes, and all 115 original cards unchanged. Inline JavaScript syntax, `git diff --check`, and 10 numerical spot checks passed. NotebookLM source URLs were retrieved directly for the applicable work, energy, and power suggestions. Risk: item 6; feature-level independent verification remains planned.

### L13 — T3 work-unit commit and native assessment
Committed the T3 cards as `80c038b` (`feat: add UASLP work and energy exercises`). Native assessment with `--untracked-scope=exclude` succeeded: risk `medium`, `review_due: false`, reason `under_budget` for the committed range from `main`. No review lifecycle was started.

### L14 — T4 started
T4 is in progress; momentum and collision cards are the remaining clear exam set.

### L15 — T4 verified
Added 10 momentum and collision cards. Structural smoke check passed: 66 total new cards, unique IDs, all required fields/steps, registered diagrams, valid direct video URL shapes, and all 115 original cards unchanged. Inline JavaScript syntax, `git diff --check`, and 13 numerical spot checks passed. NotebookLM direct URLs were retrieved for the relevant one- and two-dimensional collision lessons.

### L16 — T5 started
The final audit is in progress. One distinct source item (`tit2.jpeg` P5) remains deliberately omitted pending a clearer diagram; do not infer its force directions.

### L17 — T4 work-unit commit and native assessment
Committed the T4 cards as `6f07522` (`feat: add UASLP momentum and collision exercises`). Native assessment with `--untracked-scope=exclude` succeeded: risk `medium`, `review_due: false`, reason `under_budget` for the committed range from `main`. No review lifecycle was started.

### L18 — Independent verification correction
The independent verifier found that `uaslp-reg4-p05` had the Earth's post-impact velocity pointing opposite the meteorite, contrary to momentum conservation. Corrected the worked step, answer, and recoil diagram so the combined Earth–meteorite moves in the meteorite's original direction. Added `tests/uaslp-exam-problems.test.js`; it failed against the incorrect answer (RED) and passed after the fix (GREEN). The verifier confirmed 66 implemented cards and the unique-ID/field/diagram structure; `tit2.jpeg` P5 remains pending because its force directions cannot be read safely.

### L19 — Final scope and targeted recheck
The verifier's offline-only URL check could not re-fetch NotebookLM sources; the parent had already retrieved the direct source URLs with `get_source`. `node --test tests/uaslp-exam-problems.test.js` passes all three focused regression checks, including the corrected meteorite direction and diagram. `git diff --check` passes. T5 remains partial until the user clarifies the unreadable `tit2.jpeg` P5 diagram; the feature currently contains 66 of 67 distinct source problems.

### L20 — Correction commit and native assessment
Committed the meteorite direction/diagram correction and regression tests as `b8682d9` (`fix: correct meteorite recoil direction`). Native assessment with `--untracked-scope=exclude` succeeded: risk `medium`, `review_due: false`, reason `under_budget` for the committed range from `main`. No review lifecycle was started.

### L21 — User title-style choice and T6 start
User selected: "Categoría + tema". T6 is in progress; preserve stable exercise IDs while simplifying the displayed title text.

### L22 — T6 verified
Retitled all 66 implemented cards with a Spanish category and concise topic while preserving IDs and problem content. The new title-format regression test was observed RED before the changes; `node --test tests/uaslp-exam-problems.test.js` now passes all four tests, no `UASLP` exam boilerplate remains in card titles, and `git diff --check` is clean. One illegible source problem remains pending clarification.

### L23 — T6 work-unit commit and native assessment
Committed the title-format change as `601faab` (`style: clarify UASLP exercise titles`). Native assessment with `--untracked-scope=exclude` succeeded: risk `medium`, `review_due: false`, reason `under_budget`. No review lifecycle was started.

### L24 — User correction and T7
User correction: "okey pero aun estas indicando en el titulo esto uaslp-reg1-p01 eso no me gusta.\nreg es por Examen de Regularización, tit por Examen Titulo.\nno es necesario indicar que es la uaslp"
T7 replaces visible internal IDs with `Examen de Regularización N · Problema N`, `Examen a Título N · Problema N`, or `Examen extraordinario · Problema N`; the stored IDs remain unchanged.

### L25 — T7 verified
The header and diagram label use the readable exam label formatter; `node --test tests/uaslp-exam-problems.test.js` passes all five tests, inline JavaScript syntax passes, and `git diff --check` is clean.

### L26 — T7 work-unit commit and native assessment
Committed the human-readable exam labels and regression test as `12abfcf` (`fix: display readable exam labels`). Native assessment with `--untracked-scope=exclude` succeeded: risk `medium`, `review_due: false`, reason `under_budget`. No review lifecycle was started.

### L27 — User disposition for Título 2
User correction: "bien, omite ese del tit2, ya que no tengo una mejor imagen. y a todos los problmas de tit2 le indicas una advertencia de que puede tener errores debido a la calidad de la imagen."
The user explicitly authorizes omitting `tit2.jpeg` P5 and requests a visible image-quality caution on every remaining Título 2 problem.

### L28 — T8 started
T8 is in progress. Keep the six existing Título 2 cards and their solutions, add a clear warning about possible image-reading errors, and leave the omitted P5 without a card.

### L29 — T8 verified
Added a visible warning about image-reading errors to all six implemented Título 2 problems and kept P5 omitted per user direction. `node --test tests/uaslp-exam-problems.test.js` passes all six tests, inline JavaScript syntax passes, and `git diff --check` is clean.

### L30 — T8 work-unit commit and native assessment
Committed the Título 2 image-quality warnings and regression test as `153a842` (`feat: warn on Título 2 scan quality`). Native assessment with `--untracked-scope=exclude` succeeded: risk `medium`, `review_due: false`, reason `under_budget`. No review lifecycle was started.

### L31 — User ordering request and T9 start
User request: "okey y ahora. solo necesito que ordenes los problemas. primero son los de extraordinario, luego los de titulo y luego los de regularización"
T9 is in progress; sort the displayed exam cards by `extra`, then `tit`, then `reg`, preserving exam/problem-number order and stable IDs.

### L32 — T9 verified
The rendered UASLP section now sorts Extraordinary first, then Title, then Regularization, with numeric exam/problem order within each group. The ordering regression test, full test file, and `git diff --check` pass; card data and stable IDs are unchanged.

### L33 — T9 work-unit commit and native assessment
Committed the display ordering as `28e6509` (`fix: order UASLP problems by exam type`). Native assessment with `--untracked-scope=exclude` succeeded: risk `medium`, `review_due: false`, reason `under_budget`. No review lifecycle was started.

### L34 — User request and T10 start
User request: "por ultimo quiero que revise nuevamente los pasos y te asegures que no obvias cosas. tienen que ser más descriptivos para que cada paso se entienda sin necesidas se ir a investigar por mi cuenta que fue lo que hiciste."
T10 is in progress; all 66 implemented solution sets are in scope, with omitted tit2 P5 retained as an explicit exclusion.

### L35 — User scope confirmation
User response: "sí es así, pues continua". Confirmed that the 66 cards are the exam problems from the supplied images, with no textbook problem set added.

### L36 — T10 verified
Expanded the vector, kinematics, and projectile solutions in 30 cards, clarifying reference axes, equations, substitutions, signs, units, and every requested subpart. The 7 regression tests, inline JavaScript syntax check, and `git diff --check` pass. Test-first exception: explanation depth has no deterministic RED oracle; final independent review of all revised steps remains planned.

### L37 — T11 verified
Expanded the force, equilibrium, friction, work, energy, power, and spring solutions in 26 cards with explicit force balances, energy changes, and sign conventions. The 7 regression tests, inline JavaScript syntax check, and `git diff --check` pass. Final independent review remains planned.

### L38 — T12 started
T12 is in progress; expand the self-contained steps for all 10 momentum and collision cards.

### L39 — T12 verified
Expanded the ten momentum/collision solutions to show sign conventions, component equations, the inelastic/elastic conservation law, post-collision energy conversion, and the conclusion for each subpart. The 7 regression tests, inline JavaScript syntax, and `git diff --check` pass.

### L40 — T13 started
The final independent audit will inspect every revised solution and check for skipped subparts or missing reasoning; no changes to answers or assumptions are intended without evidence.

### L41 — T13 independent audit complete
The independent read-only audit reviewed all 66 implemented cards against the supplied scans and found no S5 blockers or answer inconsistencies. S1, S2, and S4 were met. It reported S3 as unverified because its scratch-only audit could not retrieve NotebookLM sources; the parent resolved this evidence gap by calling `get_source` for all 14 unique video URLs used by the 28 suggestions. Each exact URL in `index.html` matched the NotebookLM source URL, including sources from “Videos FISICA” and “FISICA MOMENTO LINEAL COLISIONES”; S3 is therefore met. The verifier noted one non-blocking clarity advisory for the numerical substitution in `uaslp-reg3-p01`; no blocker or correction was required. The 7 regression tests, inline JavaScript syntax check, and `git diff --check` had passed after the solution edits. Test-first exception: prose-detail changes have no meaningful deterministic RED oracle. Scratch copies: `/tmp/opencode/t13-audit-candidate`, `/tmp/opencode/t13-audit-baseline` (parent must remove).

### L42 — T10–T13 commit and native assessment
Committed the expanded worked steps and their regression test as `672e87a` (`docs: expand UASLP worked solutions`). Native assessment against `main` returned high risk and `review_due: true` due item 6 and the pre-existing branch `.gitignore` change. The user declined consent to review this exact candidate; no review record or reviewer run was created, and no global or clone-local RDD setting was changed. The exact candidate-scoped decline permits ordinary repository delivery.
