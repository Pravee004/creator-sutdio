# Canopy Studio implementation audit

The 42 specification files are in `doc/`. AGENTS and the master specification establish the product constraints. The roadmap defines delivery order, the visual blueprint defines the workspace targets, and audit 40 defines the acceptance workflows. This report tracks evidence against those workflows. The current build is partially verified.

## Specification coverage

| Documents | Implementation reviewed | Remaining acceptance work |
| --- | --- | --- |
| AGENTS, 00–04 | React/TypeScript architecture, normalized entities, command history, IndexedDB and save coordination | Complete type-specific validation of imported activities and artwork, reference integrity after deletion, storage failure and concurrent-tab scenarios |
| 05–09, 39 | Workspace shell, compact controls, drawing stage, contextual inspector, resizable canvas, dialogs | Full keyboard and contrast audit, panel-by-panel visual comparison, smaller viewport overflow checks |
| 10–14 | Projects, scene duplication, asset placement, scene canvas, isolated artwork and character poses | Nested groups, compound path operations, multi-selection transforms and full animation playback parity |
| 15–19 | Timeline, object-local time, actions, appearance, media import and playback | Full action parameter coverage, event-audio scheduling, audio mix parity, track editing and action retiming |
| 20–22 | Typed variables and lists, timers, rules, activity lifecycle | Scope/reset combinations, timer completion, rule ordering and overlapping waits |
| 23–34 | Twelve activity definitions, type-specific setup, learner surfaces and evaluation | Activity-specific gaps below |
| 35–38, 40 | Preview/player sharing, portable package, WebM, source archive, automated checks and smoke lesson | Package parity for the remaining activity variants, export fidelity across browsers, complete roadmap acceptance |

## Functional evidence

| Audit rows | Observed result | Remaining verification |
| --- | --- | --- |
| F01–04 | Created a lesson through the dashboard and reopened saved work. Duplicated the interactive sample scene, undid and redid it. Save-drain unit tests cover a write arriving during a pending save and retry after failure. | Complete rename, reorder and delete reference matrix. Simulate quota exhaustion in a browser. |
| F05–06 | Inserted and positioned three independent apple objects and persisted a new audio asset. | Group transforms, concurrent asset references, checked deletion and media import variants. |
| F07–09 | Opened a scene character in an isolated draft, copied a pose, applied the character, and reopened the fourth pose. Built and reordered a three-frame sequence with visual frame controls. Drew a shape by dragging, typed into a text object, closed a cubic Pen path and edited its control handle with undo and redo. A linear gradient with two stops was created, reversed and rendered in the scene after Apply. Artwork output checks exercise the shared renderer. | Full gesture undo/cancel matrix, compound path editing, draggable gradient stops and animation-library reference safety. |
| F10–13 | Authored bounce motion and timed blocking activity. Scene tracks expose simultaneous clips in separate rows. Changed action timing with the keyboard and undid it. Previewed the action on the canvas and dragged a motion curve control point. Numeric timing and timeline gestures write through project commands. | Object-local timing after trim/extend, path motion, all appearance changes and deterministic runtime final states. |
| F14 | Inserted the sample chime and reopened its clip after reload. | Actual sound measurement, trim/fade accuracy, mute and seek across event and scene clocks, narration device capture. |
| F15–16 | Authored a score variable and bound display. Changed and undid the initial score and reopened a typed list with its first item. Linked correct and incorrect feedback to an activity. Mapping inspector edits the canonical rules. | All scopes, list actions, timer expiry and condition/branch reordering. |
| F17–19 | Counting preview blocked at 6.0s. Incorrect submission returned the count to zero. A correct submission awarded 10 and restart restored zero. The published tap lesson also rejected a wrong response and rewarded a correct response once. | All modes for each activity, feedback settlement order, seek behavior. |
| F20 | Sample package advanced to the next scene on completion. | Guarded story branches, revisit policies and pending action cancellation. |
| F21 | Archive tests cover restoration of binary assets. | Full browser import into a clean library and fidelity of malformed-project diagnostics. |
| F22 | Chrome decoded the 1920 × 1080 WebM, played it to the expected 14-second endpoint and measured an audible signal in the full-length audio track after explicit linearization. | Frame-level sync, cue and mix fidelity, complex motion and unavailable codec handling. |
| F23 | Unpacked the exported HTML lesson, served it without the editor entry point, answered incorrectly and correctly, advanced, and restarted. | Offline media mix and parity for all twelve activities. |
| F24–25 | Exported SVG and PNG from the artwork selector. Persistence tests exercise failed saves, and archive tests exercise dependent media. | Pixel bounds, transparency and full error recovery matrix. |

## Activity release gates

| Activity | Evidence and outstanding cases |
| --- | --- |
| A01 Tap/click | Published package passed wrong, correct, repeated-input and restart checks. Multi-select, explore and reveal variants remain open. |
| A02 Multiple choice | Choice setup and learner controls present. Shuffle, poll and multiple-answer parity remain open. |
| A03 Drag/drop | Source/target assignment present. Placement capacity, snap and return need full browser verification. |
| A04 Match pairs | Pair assignment and invalid target handling present. Locked and over-capacity connection workflows remain open. |
| A05 Arrange | Authoring supports ordered participants. Fixed positions and retry need verification. |
| A06 Fill blanks | Accepted-answer setup present. Word bank tokens, numeric range and Tamil IME remain open. |
| A07 Counting | Created the three-apple lesson in the editor and passed manual wrong/correct submission and restart. Repeated the same outcomes with the exported counting lesson. Weighted objects and uncount policies remain open. |
| A08 Drawing/tracing | Pointer strokes render on the learner surface. Trace coverage and adversarial stroke-quality cases remain open. |
| A09 Coloring | Runtime coloring surface present. Region-level undo, isolation and exported colors need verification. |
| A10 Voice | Transcript and provider handling implemented. Microphone permissions, device cleanup and fallback need supported-device testing. |
| A11 Puzzle | Piece movement and rotation controls present. Snap radius, rotation tolerance, locking and restart need verification. |
| A12 Story | Destination setup and runtime choice path present. Conditional routing, revisit and single-transition guarantees remain open. |

## Reproduction

Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run build:player`. After the Studio build, run `node qa/browser-smoke.mjs`. The browser test starts a temporary loopback server and isolated Chrome profile. Set `CHROME_BIN` to a Chrome executable on platforms other than macOS.

The screenshot directory contains the original Scene capture, refreshed Scene and character Design captures at 1024 × 768, 1440 × 900 and 1920 × 1080, and learner activity and feedback frames. Inspect the images at their native sizes. They record individual states and do not establish keyboard, assistive technology or cross-browser acceptance.

The counting regression uses a generated sample chime for the timed audio clip. Recorded narration, exact feedback-audio settlement, the complete scrub/undo sequence and a complete event-by-event trace beyond the observed matching preview and package outcomes remain outstanding for the mandatory integration lesson.


## Editor interaction checks

In Scene mode, Ctrl/Cmd K opens command search. With a character selected, typing “motion path” and pressing Enter creates a timed action, selects its inspector and opens the object timeline. The regression drags its curve handle, previews a bounce on the canvas and uses the arrow keys to retime and undo a timeline action. A separate test creates a pose sequence, moves the third pose into the second slot, changes playback speed, saves it and reopens its frames. Direct Scene text entry is checked in both the preview and the published package.

In Design, P selects the Pen. Clicking places corners, dragging places curve handles, selecting the first point closes the path and Enter finishes an open one. A selects point editing. A Chrome pointer test closes a curved path and drags its Bézier control handle, then verifies that Undo restores the original path geometry and Redo reapplies it. Geometry tests cover scaled path controls and the world position of rotated and flipped paths after bounds change.

Screenshots for these interactions include `motion-presets.png`, `motion-inspector.png`, `motion-path.png`, `design-pen-path.png`, `pose-sequence.png` and `command-search.png`.
