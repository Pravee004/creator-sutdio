# Canopy Studio — 40: UI and Functional Audit

**Version:** 1.0 · Repository audit and remediation contract  
**Audience:** Codex, React engineers, product designers and QA  
**Related:** [Master specification](00-MASTER-SPECIFICATION.md), [Visual blueprint](39-VISUAL-DESIGN-BLUEPRINT.md), [Quality](37-TESTING-AND-QUALITY.md), [Roadmap](38-IMPLEMENTATION-ROADMAP.md).

## 1. Purpose and evidence boundary

The product owner reports that the existing Antigravity implementation has an acceptable UI structure, but looks basic and is not completely implemented. Preserve that structure and all verified working functionality. Improve visual execution and complete missing behavior rather than restarting the project automatically.

The owner supplied a Studio screenshot with the audit request, but its pixels were not available for inspection during preparation of this file. No specific screenshot finding, exact measured dimension, control failure or code defect is asserted here. The repository, running application and test results are also unavailable. This is an actionable audit plan with owner-reported findings and unverified hypotheses, not a completed source-code audit. Codex must inspect the screenshot if provided in the repository and capture fresh browser evidence before classifying any defect as confirmed.

| Evidence ID | Evidence | Status | Implication |
|---|---|---|---|
| E01 | Owner: overall UI structure acceptable | Reported | Preserve Scene/Design workspace and improve in place |
| E02 | Owner: visual appearance too basic | Reported | Compare actual screenshots against document 39 |
| E03 | Owner: functionality not clearly complete | Reported | Audit actual code, persistence and learner workflows |
| E04 | Approved specifications 00–38 and AGENTS.md | Requirements | Establish acceptance criteria; not implementation evidence |
| E05 | Screenshot attached to chat | Not inspectable here | Retrieve owner reference in repository or capture actual browser |
| E06 | Repository, runtime and tests | Not inspected | All implementation findings initially unverified |

## 2. Non-negotiable constraints

- React only, TypeScript TS/TSX, SCSS and BEM; no Angular, AngularJS or Vue. Preserve compatible libraries and inspect installed versions before adding dependencies.
- Exactly two primary modes: Scene and Design. Video and interactive lessons share Scene Mode.
- Single contextual left panel, narrow rail, large central canvas, contextual toolbar and bottom Scene/Object Timeline. No permanent right inspector. Design is isolated artwork editing with conditional pose strip.
- Premium compact visual controls, progressive disclosure, meaningful icons, direct canvas manipulation. No generic CRUD dashboard or long automatically generated forms.
- One canonical authored project, shared compiler, action registry, event rules, data and interaction engine; one runtime for Preview and published lessons.
- Never substitute a UI redesign for functional implementation. Mock APIs are permitted, but local persistence must work and simulated providers must be explicitly labeled.
- Do not remove existing features, user projects, storage migrations, tests or working components merely to simplify refactoring. No destructive reset, force checkout or overwrite of unrelated work.

## 3. Phase A — Capture the baseline

1. Read AGENTS.md, master, roadmap, testing, visual blueprint and relevant detailed specs. Resolve conflicts using the master and product-owner requirements; record unresolved decisions rather than silently inventing scope.
2. Inspect repository tree, package manifest, lockfile, git status, app entry points, route structure, SCSS organization and build/test scripts. Identify the framework and actual package versions. Inspect changes already made by the owner; do not revert unrelated files.
3. Establish reproducible startup commands from the repository. Run existing typecheck, lint, test and build scripts as available; capture exact command, exit code and failures. Do not invent a successful command or test count. If dependencies or browser access are blocked, record the blocker.
4. Open the actual app and capture Scene and Design mode at 1920×1080, 1440×900 and 1024×768 CSS viewport, 100% zoom. Use the same seeded project and stable selection. Capture console and network errors. Keep owner screenshot as separate reference, not a golden baseline unless its intended status is confirmed.
5. Create a feature inventory linking actual source paths to requirements and tests. Trace each visible action to command, state update, persistence, runtime evaluator and test. Distinguish working, partial, missing, defective, unavailable capability and unverified.
6. Save baseline evidence in an audit folder or equivalent existing convention. Propose a small first remediation patch and run regression checks before larger changes.

Recommended evidence tree (adapt to existing repository):

```text
artifacts/audit/
  baseline/
    screenshots/
    commands.md
    feature-inventory.md
  after/
    screenshots/
  findings.md
  verification.md
```

Do not store raw child recordings, transcripts, private projects, tokens, secrets or unnecessary personally identifiable information in the evidence folder. Use synthetic fixtures.

## 4. Visual audit matrix — hypotheses, not observed defects

Check every row against the actual app. Mark confirmed only when screenshot, computed layout or reproducible interaction supports the finding. All rows are initially OPEN / UNVERIFIED.

| ID | Audit target | What to inspect | Required remediation if defective | Reference |
|---|---|---|---|---|
| V01 | Overall shell | Extra mode, duplicated bars, permanent right inspector | Preserve two modes and approved left-panel layout | 06–08,39 |
| V02 | Typography | Oversized headings, inconsistent font, low-contrast labels | Inter or approved fallback; consistent 12–14px editor hierarchy | 05,39 |
| V03 | Color system | Unrelated grays, oversaturated accent, decorative gradients | Use canonical tokens and restrained purple accent | 05,39 |
| V04 | Spacing | Inconsistent margins, alignment, empty padding | Use shared spacing tokens and section rhythm | 05,39 |
| V05 | App bar | Unbalanced project identity, modes or transport | Stable zones, clear active state, functional save status | 06,39 |
| V06 | Navigation rail | Inconsistent glyphs, text crowding or hidden active state | Shared 18–20px icons, labels/tooltips and active treatment | 06,39 |
| V07 | Left panel | Oversized cards, repeated headings, nested scroll | Compact rows and sticky context header, resizable panel | 06,09,39 |
| V08 | Scene list | Inconsistent thumbnails, truncated actions | Aligned thumbnail, name, duration and menu | 10,39 |
| V09 | Layer tree | Weak hierarchy or oversized rows | Indented tree, selected row, visibility and lock | 11,39 |
| V10 | Asset library | Broken/stretch thumbnails or inconsistent tiles | Real previews, stable aspect ratio and compact filters | 12,39 |
| V11 | Activity library | Generic marketing cards or all forms visible | Compact visual templates and contextual setup | 22–34,39 |
| V12 | Canvas | Tiny artboard, clipping, distorted aspect ratio | Use remaining space, fit and zoom, precise overlays | 11,39 |
| V13 | Properties | Long form dump, duplicate field labels, clutter | Compact visual controls and conditional sections | 09,39 |
| V14 | Motion actions | Every action expanded or duplicate duration | Collapsed list, chosen config only, timeline duration | 17,39 |
| V15 | Timeline | Generic table, ruler/clip misalignment, inconsistent tracks | Real shared coordinate transform and compact tracks | 15,39 |
| V16 | Audio | Fake waveform or misleading playback status | Real analysis or clearly unavailable state | 19,39 |
| V17 | Interaction states | Permanent empty strip or duplicate logic | Show only contextual states; canonical rules | 21–22,39 |
| V18 | Design workspace | Scene controls remain visible, tools disconnected | Isolated artboard and contextual artwork tools | 08,13–14,39 |
| V19 | Mapping | Unreadable edges, duplicated rule editor | Derived graph, meaningful ports and shared editor | 21,39 |
| V20 | Responsive layout | Overflow, overlapping controls, inaccessible menu | Flex/grid constraints, collapse and overflow strategy | 06,39 |
| V21 | Control states | Missing hover, focus, disabled or loading state | Shared component states and keyboard focus | 05,37 |
| V22 | Feedback | Static saved indicator, generic errors, fake success | Actual state, clear recovery and explicit capabilities | 04,35–37 |

## 5. Visual remediation order

### B1 — Foundations

Inspect computed styles and identify duplicate tokens or inconsistent component variants. Consolidate shared SCSS variables/CSS custom properties without adding a second theme. Establish text styles, compact fields, buttons, icon buttons, tabs, segmented controls, tooltips, popovers, swatches, sliders, section headers and tree rows. Match approved tokens from 05 and proposed visual sizes from 39. Preserve component behavior and accessibility. Verify dark surfaces, active selection and focus at all three viewports.

### B2 — Workspace and canvas

Refine the shell rather than replace its structure. Reduce unused chrome; make the primary editing surface dominant. Apply resizable/collapsible contextual panel, stable rail and main toolbar. Preserve selected objects across panel switching and remember panel width as UI preference. Confirm canvas fit and zoom do not change authored coordinates. Ensure overlays are correctly clipped and pointer events reach eligible objects. Capture before/after screenshots for Scene and Design.

### B3 — Inspector and management panels

Make object properties compact, contextual and directly editable. Keep common rows for position, size, rotation, appearance, fill and stroke; use presets, swatches and sliders, not a giant form. Motion list shows only selected configuration. Scene, layers, assets, activities and data share visual language and scrolling conventions. Preserve direct canvas assignment and keyboard access. Advanced controls remain collapsed until needed.

### B4 — Timeline and interaction authoring

Refine actual clip lanes, ruler, transport, playhead, track controls, waveform and object timing. Ensure all pixel geometry derives from one time scale. Validate track hide/lock/mute distinctions and scene duration. Make interaction-state cards compact and contextual. Mapping uses a derived graph and focused editor. Do not create a second engine or fake clip bars.

### B5 — Design and learner preview

Refine vector toolbar, artboard, layers, fill/stroke and pose strip. Verify changes persist only through draft Apply. Distinguish authored art from editor chrome. Preview contains learner-facing content with real runtime actions, not authoring panels or static mocked outcomes. Maintain accessible student inputs.

Each batch must be integrated into existing code and followed by relevant functional tests. Do not postpone all testing until the final batch. If a foundational runtime bug blocks visual verification, repair the smallest necessary dependency first and document it.

## 6. Functional audit matrix

Every row starts UNVERIFIED. A screenshot, presence of component, or passing typecheck is insufficient to classify a feature as working.

| ID | System | Verification workflow | Expected result | Reference |
|---|---|---|---|---|
| F01 | Project lifecycle | Create, rename, reopen and delete a test project | Commands persist and references remain valid | 04,10 |
| F02 | Autosave | Edit, wait for save, reload and simulate failure | Latest revision restores; failure is visible and recoverable | 04 |
| F03 | Undo/redo | Move, rename, duplicate, delete and undo/redo | Each logical operation reverses atomically | 04,11 |
| F04 | Scene management | Add, reorder, duplicate and delete scenes | Stable IDs and navigation references are handled | 10 |
| F05 | Object editing | Select, move, resize, rotate, flip, group | Canvas and inspector agree after save/reload | 11 |
| F06 | Asset lifecycle | Import, add multiple instances, edit and delete reference | Independent instances and checked asset dependencies | 12 |
| F07 | Design draft | Edit artwork, cancel, apply and undo | No changes leak on cancel; Apply is one transaction | 08,13 |
| F08 | Vector tools | Draw paths, modify nodes, fill, stroke and export SVG | Geometry remains editable and renders consistently | 13 |
| F09 | Character poses | Create poses and reusable sequence, assign to scene | Playback respects timing and anchor | 14 |
| F10 | Scene timeline | Create V/I/A tracks and resize/move clips | One authoritative duration, correct clip lifetimes | 15 |
| F11 | Object timeline | Add actions, move object clip, trim and extend | Local timing preserved; warnings for out-of-range actions | 15–16 |
| F12 | Motion | Move, eased Glide, Rotate, Bounce, Shake, Scale, Flip, Return, Path | Deterministic transforms and correct final state | 17 |
| F13 | Appearance | Show, Hide, Highlight, Color, Opacity, Image, Pose, Text | Correct authored/runtime separation and persistence | 18 |
| F14 | Audio | Import, trim, fade, mute and seek | Real audio synchronized with scene clock | 19 |
| F15 | Data | Create number/text/boolean, lists, timers and displays | Typed actions and correct scope/reset behavior | 20 |
| F16 | Rules | Create trigger, guard, true/false groups and reorder | Mapping and state strip reflect same canonical rule | 21 |
| F17 | Interaction lifecycle | Activate blocking task, answer, retry and complete | Scene waits, feedback runs, resume once | 22,35 |
| F18 | Score | Award points, double-tap, retry and seek | No duplicate reward, no authored-state mutation | 16,20–22 |
| F19 | Preview | Play Scene, Play Project, Test Activity | Isolated runtime with same semantics as player | 35 |
| F20 | Navigation | Branch, revisit, cancel old pending actions | One transition, no stale callbacks or loops | 34–35 |
| F21 | Project archive | Export then import into clean test context | Editable project and dependencies restored | 36 |
| F22 | Video | Export supported resolved linear lesson | Actual decodable media, correct length and audio | 36 |
| F23 | Interactive export | Open package in supported hosting context | Runtime and assets operate without editor | 36 |
| F24 | Artwork export | Export SVG/PNG and inspect actual outputs | Correct bounds, transparency and no editor overlays | 36 |
| F25 | Error handling | Missing asset, invalid reference, unsupported provider | Explicit safe error or fallback; no false completion | 35–37 |

## 7. Activity-by-activity verification

Use shared test fixtures and actual authoring UI, not hardcoded student demos. For each activity, create/configure, save/reload, test, trigger feedback and verify preview/player parity. Verify incorrect, correct, partial or ungraded outcomes as appropriate. Do not require a proposed extension before it is explicitly supported; unsupported options must be honest and non-inert.

| ID | Activity | Primary verification | Critical regression |
|---|---|---|---|
| A01 | Tap/Click | Select correct fruit; select multiple; reveal; explore; continue | Duplicate taps cannot award twice |
| A02 | Multiple Choice | Single/multiple, poll, shuffle and submit | Correct IDs unchanged after shuffle |
| A03 | Drag & Drop | Assign basket, capacity, snap, wrong return | Provisional placements not prematurely graded |
| A04 | Match Pairs | Connect animals/homes, remove and lock | Duplicate or over-capacity connection rejected |
| A05 | Arrange Order | Insert/swap numbers, submit and retry | Fixed items remain fixed |
| A06 | Fill Blanks | Accepted alternatives, numeric, Tamil IME, word bank | Composition not prematurely submitted; token reuse correct |
| A07 | Counting | Tap distinct apples, weighted groups and uncount | Quantity distinct from score; no repeated reward |
| A08 | Drawing/Tracing | Draw reference path with coverage and accuracy | Thick brush or repeated scribble cannot fake success |
| A09 | Coloring | Assign vector regions, palette, undo and submit | Runtime fills do not mutate source asset |
| A10 | Voice Answer | Permission, final transcript, retry, fallback and cancel | No fabricated pronunciation score; mic released |
| A11 | Puzzle | Place and rotate pieces, snap and lock | Position and orientation both validated |
| A12 | Interactive Story | Choose destination, condition and revisit | Single navigation and preserved scoped progress |

## 8. Integration smoke lesson — mandatory vertical slice

Create a synthetic lesson named Audit — Count the Apples. Use a character and three individual apple objects, a narration asset and one blocking activity. Establish a 10-second authored scene with question at 6 seconds. Assign a real motion/action before the question, use a score variable initialized to zero, and bind a visible score label. Set a correct response rule to increase score by 10, play feedback and complete; configure an incorrect response to give feedback without awarding points. Use required waited actions before resume.

Verify the following sequence:

1. Create the scene in the editor using real controls, not a direct fixture mutation only. Add assets, configure object lifetime and local action ranges, add audio and activity.
2. Save and reopen; compare canonical data and actual rendered scene. Move one clip and undo/redo; confirm timing follows authoritative compiler.
3. Scrub to just before 6s, then 6s and just after on a visual-only timeline. Check expected object visibility and no score mutations.
4. Restart real Play Scene. At activation scene clock is frozen exactly at 6s. Wait without answering: no timeline drift; eligible learner input remains available.
5. Answer incorrectly. Check feedback, attempts and score 0. Retry through real lifecycle. Answer correctly; verify score 10 exactly once even if the input is repeated or callback arrives twice.
6. Feedback animation/audio uses feedback clock while scene clock remains frozen. After completion and required settlement, scene resumes from activation time, ends at 10s and releases resources.
7. Restart creates fresh runtime score 0; authored project and initial value are unchanged. Reload still shows authored score 0.
8. Test the same activity independently and in published player; compare semantic event trace, values and final state. For interactive export, test the actual output package in supported context. For video, explicitly resolve the activity path before rendering.

Record exact observed output and pass/fail for each step. A failure blocks promotion of the related work package, not necessarily unrelated independent improvements.

## 9. Existing implementation investigation

Trace actual components and data ownership before refactoring. Identify UI-only handlers (`onClick` that only logs, opens a placeholder, or sets unrelated local state), mock success timers, hardcoded scores, duplicate sources of duration, unconnected forms, missing command handlers and incompatible schema versions. Search for TODO/FIXME and disabled controls as leads, not proof of defects. Inspect every relevant path and reproduce the behavior.

Check application boundaries:

- Editor UI reads selectors and submits validated commands; no direct uncontrolled mutation of project data from components.
- Authored state and learner runtime cannot overwrite each other. Blob storage and save revisions are durable. Mocks do not reset user projects on reload.
- Action registry is used consistently by inspector, compiler and runtime. New action types need schema, serialization, editor config and evaluator tests.
- Interaction types implement shared registry contracts. Activity-specific validators are pure where possible. UI adapters handle native resources and input without duplicating grading.
- Scheduler uses explicit clocks and generation/attempt cancellation. Seek does not replay side effects. Preview and exported player do not fork semantics.
- Mapping reads/writes the same rules as Interaction States. Layout positions are not executable state.
- Export reports real artifacts after verification and explicit capability checks. No fabricated media or hosted URL.

Preserve compatible code. Prefer targeted extraction of duplicate logic behind a tested adapter. If current architecture is incompatible, propose migration with data preservation, characterization tests, fallback and explicit scope. Never blanket-delete existing source or replace all components merely because they look basic.

## 10. Findings, severity and remediation tracking

Use one row per verified issue. Store exact reproduction and evidence path. The following is a template, not a list of observed defects.

```markdown
| ID | Requirement | Status | Severity | Evidence | Reproduction | Root cause | Proposed fix | Files | Tests | Verification |
|----|-------------|--------|----------|----------|--------------|------------|--------------|-------|-------|--------------|
| ... | ... | Unverified | TBD | ... | ... | ... | ... | ... | ... | ... |
```

Status values: Unverified, Confirmed, In progress, Fixed awaiting verification, Verified fixed, Deferred with reason, Not applicable. Severity: P0 data loss/privacy/security or unusable core; P1 critical workflow failure; P2 significant functional or visual problem; P3 polish. This severity rubric is a proposed application of 37, not an observed prioritization. Assign impact based on reproduction. Fix root causes over cosmetic workarounds. A known unresolved P0/P1 blocks release. Visual issues can be P1 if a control becomes inaccessible.

Record baseline and after results for the same case. If a test was already failing, keep that distinction. Do not report a failing or skipped test as passed. Do not lower assertions to conceal regressions. If no browser environment is available, mark visual verification blocked rather than claim it was done.

## 11. Implementation checkpoints and evidence

| Gate | Required output | Pass condition |
|---|---|---|
| G0 Baseline | Repo inventory, screenshots, commands, feature matrix | Actual status recorded, blockers explicit |
| G1 UI foundation | Tokens and reusable controls | Consistent visuals, existing behaviors preserved |
| G2 Workspace | Scene and Design screenshots at 3 widths | No overflow, approved layout and canvas fit |
| G3 Inspector/timeline | Real edits and state integration | Save/reload, undo/redo, correct timing |
| G4 Interactive slice | Smoke lesson trace | Score once, feedback while paused, resume correctly |
| G5 Activities | Individual acceptance evidence | All supported workflows pass or limitations disclosed |
| G6 Delivery | Actual project/artwork/media/package verification | Outputs usable within supported capabilities |
| G7 Release | Full test report and screenshot comparison | Applicable document 37 gates pass |

Use existing roadmap 38 for dependencies. These audit gates refine an existing-project remediation workflow; they do not replace roadmap phases or permit skipping foundational prerequisites. Visual work may proceed in parallel with compatible functional repair, but merge only with tested integration.

## 12. Screenshot review rubric

Score each dimension 0–2 after actual inspection: 0 unacceptable, 1 partial, 2 consistent with blueprint. This is a proposed review aid, not a numerical design-quality measurement. Do not invent an initial score.

Dimensions: hierarchy, typography, surface/color consistency, spacing/alignment, visual density, canvas prominence, inspector clarity, timeline legibility, mode consistency, control states/accessibility. Aim for 2 across dimensions after remediation; record concrete exceptions with viewport and evidence. Never use the rubric to override a confirmed functional failure.

## 13. Final instruction for Codex

Read all specifications and this audit plan. Inspect the current project before changing it. Capture real screenshots, establish what works and identify what is missing. Preserve the approved workspace and use 39 as the concrete visual target. Work in small, coherent patches that connect UI, commands, persistence and runtime. Continue through the applicable implementation roadmap instead of stopping after a report or a static redesign. Use React and TypeScript only as the frontend stack, SCSS/BEM and reusable components. No Angular. Run actual tests and browser workflows after each patch. Report exact file changes, results, before/after evidence, unresolved defects and next eligible work. Do not fabricate screenshots, test results, feature completion or provider support. If a decision is not specified, choose a compatible reversible engineering default and document it; escalate only material product conflicts or destructive actions.

## 14. Handoff status

This document is delivered as an audit and remediation specification. No application source was inspected or modified, no browser workflow was executed and no application test was run during preparation. The screenshot could not be inspected here. The reported visual and completion concerns are the owner's observations; all specific audit checks remain unverified until Codex records evidence from the actual project. The recommended order, audit IDs, rubric and gate definitions are proposed engineering decisions. Place documents 39 and 40 alongside 00–38; keep AGENTS.md in the repository root as recommended (or explicitly tell Codex where it lives). Do not treat either supplemental document as permission to change approved features or use a different frontend framework.
