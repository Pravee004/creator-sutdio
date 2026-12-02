# Canopy Studio — 05: Design System & Visual-First UI Standards

**Status:** Implementation specification; approved workspace direction, proposed detailed tokens and component standards.

**Audience:** Codex, frontend developers, UI/UX designers and QA.

**Companion documents:** `01-TECH-STACK.md`, `02-SYSTEM-ARCHITECTURE.md`, `03-DATA-MODELS.md`, `04-STATE-AND-PERSISTENCE.md`. The forthcoming `06-STUDIO-WORKSPACE-UI.md`, `07-SCENE-MODE-UI.md`, `08-DESIGN-MODE-UI.md` and `09-PROPERTY-PANEL-SYSTEM.md` will define detailed screen and feature layouts using this system. Do not treat this document as a replacement for the domain or runtime contracts.

## 1. Objective and approved direction

Canopy Studio is a professional no-code educational creation application for adult creators. The lesson artwork may be playful; the editor itself must look mature, spacious, precise and approachable. Draw inspiration from the contextual inspector of Figma, the timeline of Premiere Pro, the vector tools of Illustrator and the visual animation workflow of Rive, without copying their interfaces or branding.

Preserve the approved layout:

- Exactly two primary modes: **Scene** and **Design**.
- Scene combines video and interactive lesson authoring.
- One left navigation rail and one resizable, collapsible contextual left panel. No permanent right inspector.
- Large central canvas with contextual editing toolbar; Scene Timeline or Object Timeline beneath the canvas in Scene Mode.
- Interaction States strip appears only when relevant to an activity.
- Design Mode isolates the selected artwork, or offers Character/Object/Background creation when nothing is selected. Advanced drawing tools, artwork layers and a contextual pose strip replace scene-specific editing controls.
- All modes and panels share tokens, components and interaction conventions.

**Non-negotiable:** Do not make the inspector look like an administrative form. Dropdowns and numeric inputs are allowed where appropriate, but the default experience must be visual-first, compact, attractive and easy. Expose controls in context, not every data field at once. Use progressive disclosure without making common actions hard to discover.

## 2. Design principles

1. Canvas first: preserve as much working area as possible.
2. Context first: display only properties that apply to the current selection and tool.
3. Visual before verbal: thumbnails, icon groups, direct manipulation and small meaningful previews before complex configuration forms.
4. Precision when needed: editable numeric values, units, keyboard access and clear timing.
5. Consistency over decoration: one component language; avoid excessive cards, shadows, gradients, borders and badges.
6. Predictability: plus adds, chevron expands, ellipsis opens secondary actions; don't combine these meanings.
7. Immediate feedback: editing is reflected on canvas or in an isolated preview; never fake success.
8. Non-destructive authoring: distinguish original asset, scene instance, draft and simulated runtime.
9. Accessible by default: labels, focus, contrast, keyboard alternatives and reduced-motion behaviour.
10. Progressive complexity: keep beginner workflows clear while exposing advanced controls on demand.

## 3. Color tokens

Use semantic CSS custom properties, not scattered hex literals in components. The following palette preserves the previously agreed colors and adds proposed semantic roles. Validate contrast for actual foreground/background pairs before shipping; a raw palette is not an accessibility guarantee.

| Token | Default | Purpose |
|---|---|---|
| `--cs-bg-workspace` | #14141C | Main shell and canvas surround |
| `--cs-bg-canvas` | #101017 | Pasteboard surrounding the authored artboard |
| `--cs-bg-panel` | #1C1C26 | Contextual panel, timeline |
| `--cs-bg-elevated` | #242430 | Menus, track headers, raised surfaces |
| `--cs-bg-input` | #181820 | Compact editable control |
| `--cs-bg-hover` | #2C2C3A | Neutral hover |
| `--cs-bg-selected` | #3D3459 | Selected row or tool background |
| `--cs-border` | #343440 | Subtle separators |
| `--cs-border-strong` | #505063 | Stronger structural boundary |
| `--cs-accent` | #8B7CF6 | Active controls, selection and primary actions |
| `--cs-accent-hover` | #A192FF | Primary hover |
| `--cs-accent-strong` | #B6A5FF | Selected text, handles, emphasis |
| `--cs-on-accent` | #14141C | Legible foreground on light purple controls |
| `--cs-text` | #F2F2F5 | Primary text |
| `--cs-text-secondary` | #9B9BAA | Secondary labels |
| `--cs-text-muted` | #6F6F80 | Disabled/decorative content only; not essential small text |
| `--cs-focus` | #B6A5FF | Keyboard focus ring |
| `--cs-success` | #56B89D | Correct, valid, saved |
| `--cs-warning` | #E5B65D | Warning, pending |
| `--cs-danger` | #E57373 | Error, destructive actions |
| `--cs-info` | #91B7F8 | Informational feedback |
| `--cs-clip-visual` | #51447C | Visual object clip background |
| `--cs-clip-interactive` | #66532E | Activity clip background |
| `--cs-clip-audio` | #305B54 | Audio clip background |
| `--cs-clip-label` | #F2F2F5 | Clip labels |
| `--cs-playhead` | #B6A5FF | Timeline playhead |

Use neutral structural colors for most surfaces. Purple must indicate a meaningful action or active state, not decorate every section. Green/amber/red always need accompanying text, icons or patterns when conveying status. Keep learner-facing authored colors independent from editor theme; changing Studio theme must not recolor authored artwork.

Do not implement a light theme as a mandatory initial deliverable. Token architecture should allow future theme variants. Test forced-colors/high-contrast behaviour and browser zoom. For ordinary text target WCAG AA contrast (4.5:1; 3:1 for qualifying large text); meaningful control boundaries and focus indicators need appropriate non-text contrast. Use stronger semantic variants if needed.

## 4. Typography

Primary font: Inter, with system sans-serif fallbacks. Use appropriate Unicode fallback fonts for Tamil and other supported scripts. Do not assume the editor font is the lesson font; authored typography is independently configurable. Self-host only properly licensed font assets; do not require a remote font request for basic editor operation.

| Role | Size | Line height | Weight |
|---|---:|---:|---:|
| Project title | 15px | 22px | 600 |
| Panel heading | 14px | 20px | 600 |
| Section heading | 13px | 18px | 600 |
| UI label / row | 13px | 18px | 400–500 |
| Compact control | 12px | 16px | 400–500 |
| Metadata / time ruler | 11–12px | 16px | 400 |
| Empty-state title | 15px | 22px | 600 |
| Dialog title | 18px | 26px | 600 |

Use tabular numerals for timecodes, transform fields and counters. Truncate long labels only where necessary; allow access to the full label through an accessible tooltip or expanded view. Avoid uppercase labels except familiar technical abbreviations (X, Y, V1, I1, A1, FX). Support text enlargement without clipped controls. Keep default density readable, not miniature.

## 5. Spacing, sizing and density

Base spacing scale: 4, 8, 12, 16, 24, 32 px; add 2 px only for small optical adjustments. Use logical CSS properties where appropriate. Default section horizontal padding 12–16 px; row gap 8 px; related controls 4–8 px; section separation 12–16 px or a subtle divider. Avoid placing every section in a separate rounded card.

| Element | Proposed default | Notes |
|---|---:|---|
| Top application bar | 52px | 48–56px acceptable |
| Navigation rail | 52px | Icon + optional short label |
| Design tool rail | 44–48px | Group related tools |
| Contextual toolbar | 40px | Wrap/overflow by priority |
| Left contextual panel | 320px | Suggested 280–420px adjustable |
| Compact input / segment | 32px | 28px compact variant |
| Standard button | 32px | 36px for prominent actions |
| Icon button hit area | 32px | 16–20px glyph |
| Minimum pointer target | 24×24px | Prefer larger; avoid tiny dense hit regions |
| Panel row | 32px | Allow taller two-line rows |
| Asset thumbnail | 64–88px | Grid adapts to panel width |
| Timeline track row | 36px | Adjustable, audio can expand |
| Timeline panel | 25–30% of editing height | Initial 240–320px on common desktop; resize |
| Pose thumbnail | 72×64px | Label beneath artwork |
| Small radius | 4px | Inputs, clips, icon buttons |
| Medium radius | 6px | Popovers, controls |
| Large radius | 8–10px | Dialogs, occasional cards |

Primary references: 1920×1080 and 2560×1600 desktop. Minimum desktop target: 1024px width with collapsing panels and toolbar overflow. These are proposed CSS-pixel layout defaults, not hard-coded screenshot dimensions. Allow zoom and OS scaling. Use Flexbox/Grid and resizable panel primitives. Don't shrink everything proportionally to fit a narrow viewport. Allow intentional horizontal scrolling for timelines, not the entire application.

## 6. Elevation, icons and surfaces

Use flat panel surfaces and 1px separators. Reserve a restrained shadow for floating menus, drag previews and modal dialogs. Avoid glass effects, background gradients, deep shadows, ornamental borders and decorative status chips. Canvas artwork may use any author-selected styling.

Use Lucide React for standard interface icons with consistent stroke weight (approximately 1.75–2). Create custom SVG symbols only for specialized tools such as Pathfinder or curve editing when needed. All icon-only buttons must have a programmatic name, tooltip where helpful and visible active/focus states. A tooltip is not a substitute for an accessible name. Icon meaning must be consistent across Scene and Design.

Suggested icon semantics: plus = add; chevron = expand/collapse; ellipsis = options; trash = delete; eye = visibility; lock = edit protection; diamond = keyframe; play/pause = preview playback; reset arrow = restore default; link = aspect-ratio constraint. Do not use the same icon for hide and delete.

## 7. Shared application shell

```text
SCENE MODE
┌───────────────────────────────────────────────────────────────┐
│ Logo / Project / Save        Scene | Design      Export Preview│
├───────┬───────────────────┬───────────────────────────────────┤
│ Rail  │ Contextual panel  │ Contextual editing toolbar        │
│       │                   ├───────────────────────────────────┤
│Scenes │ One active panel  │                                   │
│Layers │                   │       Large lesson canvas         │
│Assets │ Properties /      │                                   │
│Activity│ Assets / Data ...│                                   │
│Data   │                   ├───────────────────────────────────┤
│Props  │                   │ Interaction States (if relevant)  │
│Mapping│                   ├───────────────────────────────────┤
│       │                   │ Scene / Object Timeline           │
└───────┴───────────────────┴───────────────────────────────────┘
```

The rail switches panel content, not project state. Keep selection across panel switches; clicking an object changes property context without forcing a disruptive switch on every click. Provide an obvious shortcut/open Properties action. The left panel scrolls independently; the toolbar and important panel header remain accessible. Resize handles need visible hover and keyboard alternatives. Collapse a panel without losing selection or unsaved work. Mapping expands into the editing area when needed; returning restores canvas view.

Design Mode shares shell tokens and controls, but uses an advanced drawing tool rail, artwork layers/properties/colors/artboard/poses navigation and isolated artboard. Character poses appear in a bottom strip only for character artwork. No scene timeline, data, activity or audio panel. Apply & Return is the prominent action. Create New Artwork is a compact choice view, not a separate application or asset library.

## 8. Component inventory and contracts

Build reusable primitives on approved dependencies (Radix UI, Floating UI where needed, Lucide React, SCSS/BEM). Do not mix multiple full UI systems. Keep controls presentational: read values from selectors, dispatch typed commands through callbacks, and never own duplicate persisted values. Component names below are proposed public design-system names; reuse equivalent existing implementations if compatible.

| Component | Usage | Required variants / states |
|---|---|---|
| Button | Text actions, primary actions | primary, secondary, ghost, danger; loading, disabled |
| IconButton | Toolbar and row controls | neutral, selected, destructive; tooltip, focus |
| SegmentedControl | Small mutually exclusive choices | icon/text, 2–4 options, selected, disabled |
| NumericInput / ScrubInput | X/Y, width, angles, values | units, mixed, bounds, precision, keyboard |
| Slider | Opacity, intensity, speed when continuous | numeric companion, disabled, reset |
| Toggle / Checkbox | Boolean / multiple selection | on, off, mixed where applicable |
| Select / Combobox | Long named option sets | search where useful, empty, unavailable |
| TextInput / InlineName | Labels, names, text | error, focus, mixed, multiline where relevant |
| ColorPicker | Fill, stroke, text, highlight | solid, gradient if supported, alpha, recent colors |
| ThumbnailPicker | Assets, poses, presets | selected, unavailable, upload, empty |
| CanvasPicker | Object/target selection | active picking, cancel, selected count |
| PropertySection | Contextual inspector grouping | collapsed, expanded, optional add action |
| PropertyRow | Compact semantic control grouping | single or paired values, label and unit |
| ActionCard | Motion, appearance, feedback actions | enabled, disabled, selected, invalid, summary |
| TimingControl | Range or instant event editing | local time, handles, numeric alternatives |
| KeyframeControl | Add/edit/navigate keyframes | none, existing, selected, disabled |
| InlinePreview | Motion, transition or pose preview | idle, playing, paused, error |
| LayerRow | Object and artwork hierarchy | selected, nested, hidden, locked |
| AssetTile | Library thumbnails | hover, selected, loading, missing |
| TrackHeader / TimelineClip | Scene and object timeline | selected, locked, disabled, trimmed, out of range |
| StateThumbnail | Interaction States | active, configured, empty, invalid |
| Popover / Menu | Contextual configuration | anchored, keyboard navigable, collision aware |
| Dialog | Destructive/complex decisions | confirm, cancel, pending, error |
| EmptyState / InlineNotice | Guidance and recoverable errors | contextual action, no ornamental illustrations by default |
| Toast / SaveStatus | Non-blocking status | success, warning, failure, action |
| ResizeHandle | Panel resizing | hover, drag, focus, keyboard |

Define controlled props, labels, optional descriptions, disabled reasons and validation contracts. Avoid components with dozens of feature-specific boolean props; compose small primitives. Use discriminated unions or typed registry definitions for action/activity editors. Keep a shared component catalog in Storybook with variants, states and interaction tests.

## 9. Visual-first property control rules (mandatory)

A property section is not a form page. Each section has a clear heading, optional expansion chevron, optional add icon and a small number of related controls. Common values are visible, advanced values appear only when meaningful. Use concise labels and arrange pairs in one row when readable. Do not hide essential state or validation in hover-only controls.

| Need | Preferred control | Avoid |
|---|---|---|
| Choose Up/Down/Horizontal | Direction icon group + tooltip | Full-width dropdown for three options |
| Choose Slow/Normal/Fast | Segmented control | Radio list with three rows |
| Change opacity or intensity | Slider + editable value | Separate text field and Apply button |
| Configure angle | Angle presets + scrub input | Long angle dropdown |
| Select destination | Canvas selection + compact coordinate control | Manually type object ID |
| Choose character pose | Thumbnail grid | Text-only pose selector |
| Choose easing | Curve preset previews | Unexplained technical enum |
| Choose asset | Searchable thumbnail picker | File path text field |
| Set motion timing | Mini timeline/range + exact timestamps | Separate editable duration duplicating timing |
| Add action | Plus menu with contextual categories | New full-screen form per action |
| Configure condition | Compact sentence-style chips | Raw expression or JSON field |
| Advanced options | Collapsible section | Permanently expanded technical controls |

Dropdowns are appropriate for long lists, languages, fonts and less visual selections. Numeric fields are essential for exact positions, timecodes and sizes. Do not ban these useful controls; avoid unnecessary repetition. Show units inline. Preserve keyboard access for all sliders, drag gestures and visual selections. Provide meaningful defaults and reset where appropriate. Validate inline, retain invalid temporary text until corrected, and avoid silently applying invalid values.

## 10. Inspector composition and applicability

One contextual inspector shell serves both modes; detailed layouts belong in `09-PROPERTY-PANEL-SYSTEM.md`. Resolve sections through the property registry and selected object/tool/activity. UI controls edit canonical records through shared commands. Never generate a generic form by iterating over every schema field.

Scene visual instance sections: name/type, Position & Size, Transform, Appearance, applicable Fill/Stroke/Effects, object-specific controls, Poses and Animations for characters, Motion and Appearance Actions. Expose only applicable properties; a bitmap image must not pretend to have editable vector paths. Design Mode exposes artwork geometry and style, not scene timing. Activity selection exposes role assignments, validation, completion and contextual feedback controls. Audio clip selection exposes waveform, volume, trimming, playback and effects.

Use independent expand and add buttons. Clicking a section header expands/collapses; plus opens relevant creation/preset selection. When adding a configured action, show the new row and open its editor with useful defaults. Back returns to the applied-action list and preserves scroll. An inspector may show summary rows for multiple configured actions without exposing all forms simultaneously.

### Example: Scene character inspector

```text
[Hen thumbnail] Hen 01                  ⋯
Character · Scene instance
────────────────────────────────────────
▾ Position & Size
  X  24%          Y  56%
  W  128          H  128         [link]
  ↻  0°           [flip H] [flip V]
▾ Appearance
  Opacity  ━━━━━━━━━●━━  100%
▸ Fill                               +
▸ Stroke                             +
▸ Effects                            +
▸ Poses                 [3 available]
▸ Animations                         +
▾ Motion                             +
  [move] Move                0–2s    ⋯
  [rotate] Rotate            2–3s    ⋯
▸ Appearance Actions                 +
```

This is a structural example, not a demand to display unsupported sections. Scene instance style and shared asset editing must remain distinct. Position values follow the domain model; displayed units may be converted without changing canonical geometry.

### Example: Bounce action editor

```text
‹ Motion       Bounce                  ⋯
Apple 01 · Motion
[small meaningful bounce path preview] ▶
Direction       [↑] [↓] [↔]
Height          ━━━━━●━━━━  25%
Speed           [Slow | Normal | Fast]
Squash & Stretch                  [on]
────────────────────────────────────────
Timing           0.00s — 2.00s
  [ draggable action range in mini ruler ]
▸ Advanced (only supported settings)
```

Direction, height, speed and squash settings must update actual preview behaviour when implemented. A decorative mock preview does not satisfy implementation acceptance. Timing edits synchronize with the same Object Timeline action record. For no-duration actions, use one timestamp instead of a range. No redundant editable Duration field.

### Example: appearance action and scoring

Show / Hide: transition tiles (Instant, Fade, Scale, Slide, etc. as supported), direction only for directional transitions, easing only when applicable, timing. Highlight: visual outline/glow presets, color swatch, intensity, applicable timing. Change Pose: pose thumbnails, no file path field. Modify Variable: compact sentence-like row `Score  [Increase]  10`, with preview/result context and supported execution policy. All edit shared action definitions, not separate form-specific data.

## 11. Direct canvas manipulation

Selection is communicated through a thin purple bounding box and handles, not heavy glow. Use distinct indicators for object selection, nested path selection, activity role assignment and locked state. Handle visuals may be small, but hit areas must be forgiving and keyboard alternatives available. Use guides for alignment and snapping; show coordinate/dimension feedback only during relevant gestures.

Single-click selects. Double-click enters appropriate editing context (text edit, group edit or object timeline when performed on a timeline clip). Do not overload double-click on canvas with unrelated actions. Escape exits a transient interaction first; subsequent Escape may clear selection. Show a breadcrumb when entering a group or isolated artwork. Pan/zoom must not mutate artwork geometry. Canvas selection and left inspector reflect the same selected ID.

CanvasPicker mode must clearly state the task, e.g. “Select drop targets”, indicate chosen roles, support cancel and a completion action. Do not leak creator-only correct answers, guides, handles or selection marks into Preview/Player/Export. Maintain an accessible DOM representation or equivalent keyboard controls for important canvas operations; renderer pixels alone are not accessible controls.

## 12. Timeline visual system

Use one shared timeline shell for Scene Timeline and Object Timeline. Ruler, playhead, zoom, scrolling and selection styling remain consistent. Track header area stays aligned with rows. Visual tracks use V labels, interactive tracks I labels, audio tracks A labels; color is secondary to label, icon and content. Background remains a scene property rather than a mandatory separate track.

Scene clip: thumbnail where appropriate, object/activity/audio name, time range represented by width, FX indicator for applied visual actions, selected outline, lock state. Do not add separate motion/appearance clips to the main timeline. Audio clips include waveform, fade handles and optional volume automation. Object Timeline shows action ranges and keyframes in object-local time with breadcrumb back to Scene Timeline. The same canonical action timing is edited by inspector and timeline.

Clip states: normal, hovered, selected, dragging, locked, disabled, missing reference, out-of-range action. Use patterns/icons for warnings and disabled states, not only opacity. Clip label contrast must remain readable. For short clips, provide accessible names and hover/focus details without stretching actual time width. Display drag handles and snapping guide when relevant. Use a vertical playhead with visible ruler marker. Maintain scroll and zoom during selection. Track reorder/resize must not create a separate timing model.

## 13. Interaction authoring visual system

All 12 activity types reuse the shell, activity inspector, role selection controls, Interaction States, action selector and Test Interaction affordance. Templates configure existing engines, not duplicate UI frameworks. Use direct canvas assignment for correct objects, targets, connections, sortable items, blanks, countable items and paths. Use visual previews for coloring, puzzle and story choices. Voice Answer needs microphone permission state and an alternative input path where configured; do not imply unavailable recognition capabilities.

Interaction States: Before, Correct, Incorrect, Hint, Completed where applicable; add specialized states (e.g. Listening, Processing) only as required. Compact thumbnails with readable labels; active border, configured indicator and accessible state names. Clicking a state opens its actions in the left panel without creating a new main mode. State authoring preview is isolated from real scoring and saved project definitions. Test Interaction initializes temporary runtime state. Exit restores the authoring context.

Mapping uses a visual node canvas with concise typed node headers, ports and connection labels. Distinguish event, condition, action and navigation via icons and labels as well as color. Keep ordinary activities usable without opening Mapping. Action cards and Mapping nodes edit the same definitions.

## 14. Design Mode component variants

Reuse shared toolbar, panel, inspector, color picker, transform inputs, layer row and dialog components. Design-specific tools use tool groups and contextual toolbar operations. Display editable Bézier nodes, handles and selected path clearly; distinguish smooth/corner nodes with shape or icon, not just color. Provide keyboard alternative for point movement where feasible. Show Fill and Stroke swatches with swap/none actions. Gradient editing uses visible stops, direct on-artboard handles and compact stop controls. Pathfinder operations use recognizable symbols, tooltip labels and clear disabled reasons. Do not show unavailable Boolean operations as working.

Layer tree supports nested artwork, group expand/collapse, lock, visibility and reorder. Document Colors are swatches with accessible names/values. Character pose strip uses consistent registration, thumbnails and clear selected/default state; add, duplicate, rename and delete use shared controls. Apply & Return commits the draft per persistence contract; Cancel/Discard must protect unsaved work. Editing a shared asset versus detaching an instance needs a clear scope choice where supported; never silently modify all scenes.

## 15. Menus, overlays and focus

Use anchored popovers for compact property editing, action selection and color/asset picking. Position within viewport, allow scrolling for long content and avoid covering the active control unnecessarily. Use one shared menu primitive; nested menus only where they reduce complexity. Provide search when lists become long. Use dialogs only for consequential decisions or focused tasks that cannot fit the inspector, e.g. dependency-aware deletion or unsaved changes. Avoid opening a modal for every property edit.

Keyboard rules: Tab/Shift+Tab traverse interactive controls; Enter/Space activate according to semantics; arrows navigate appropriate menus/segments; Escape closes current overlay and returns focus to trigger. Modal dialogs trap focus and restore it on close. Do not bind global editor shortcuts when typing in an input, except intentional scoped shortcuts. Provide keyboard alternatives to drag reordering, canvas role selection and panel resizing. Use native buttons and inputs where appropriate. Avoid nested interactive controls inside clickable rows; row selection and secondary actions must be independently focusable.

## 16. Interaction states and feedback

| State | Visual behaviour | Functional requirement |
|---|---|---|
| Default | Neutral surface and readable label | Clearly actionable |
| Hover | Subtle neutral elevation | No layout shift |
| Focus-visible | Distinct outline | Keyboard focus never hidden |
| Pressed | Slight tonal change | Immediate response |
| Selected | Purple tint/border and meaningful icon or text | Matches actual selection |
| Disabled | Muted label and reason where useful | No action execution |
| Mixed | Dash / “Mixed” | No fabricated single value |
| Loading | Compact indicator, stable width | Prevent unsafe duplicate submits |
| Invalid | Error border/icon and concise reason | Preserve input and offer repair |
| Success | Concise meaningful acknowledgement | Only after actual success |
| Empty | One clear next action | No filler or fake sample data |
| Missing | Explicit missing reference | Replace/repair/remove safely |

Save status follows `04-STATE-AND-PERSISTENCE.md`: Unsaved changes, Saving, Saved locally, Couldn't save, Recovered draft. Save status is derived from persistence state, never a decorative green label. Toasts supplement durable status; important failures must remain discoverable. Avoid interrupting every routine operation with a toast. Errors provide a concrete fix when available.

## 17. Motion and transitions in the UI

Editor UI transitions must be subtle and short: proposed 100–160ms for hover/focus, 160–220ms for menus and panel expansion. Use opacity and transform where appropriate, avoid animating expensive layout during active dragging. Timeline scrubbing and canvas pointer movement must remain immediate. Respect `prefers-reduced-motion`; disable nonessential transitions and animated decoration. This rule concerns editor chrome; authored lesson playback and user-requested action previews are separate and should provide accessible playback controls rather than silently changing authored content.

Use Motion for optional UI transitions only if beneficial. Never use UI animation as the authoritative lesson scheduler or timeline evaluator. Inline previews must be cancellable and release resources when closed.

## 18. Responsive and localization behaviour

At wide desktop resolutions maintain generous canvas space and a readable left panel. At narrower desktop widths collapse rail labels, collapse inactive sections, move less-used toolbar commands to overflow and allow panel resizing. Keep the mode switcher and Preview/Apply accessible. At 1024px width test Properties open, timeline scrolling, Design tools and Mapping return. Below supported desktop width, provide a clear fallback rather than broken authoring controls; learner player responsiveness is a separate requirement.

Support long labels, Tamil and other scripts, Unicode input, IME composition, bidirectional text where needed, and locale-aware numeric display without corrupting canonical numbers. Never apply shortcuts while IME composition is in progress. Avoid relying on fixed-width English labels. Test 200% text/zoom for applicable editor controls, with intentional two-dimensional scrolling for essential graphical workspaces. Interactive learner controls should have larger touch-friendly targets and accessible feedback; do not reuse tiny authoring controls as student UI.

## 19. Implementation standard: tokens, SCSS and BEM

Suggested organization (adapt existing structure):

```text
src/styles/
  tokens/_colors.scss
  tokens/_spacing.scss
  tokens/_typography.scss
  tokens/_sizes.scss
  themes/_dark.scss
  base/_reset.scss
  base/_focus.scss
  utilities/_a11y.scss
src/components/ui/
  Button/Button.tsx
  Button/Button.scss
  Button/Button.stories.tsx
  PropertySection/PropertySection.tsx
  PropertySection/PropertySection.scss
```

Example CSS custom properties (subset; maintain the complete semantic token inventory centrally):

```scss
:root {
  --cs-bg-workspace: #14141c;
  --cs-bg-panel: #1c1c26;
  --cs-bg-input: #181820;
  --cs-border: #343440;
  --cs-accent: #8b7cf6;
  --cs-on-accent: #14141c;
  --cs-text: #f2f2f5;
  --cs-text-secondary: #9b9baa;
  --cs-focus: #b6a5ff;
  --cs-space-1: 4px;
  --cs-space-2: 8px;
  --cs-space-3: 12px;
  --cs-space-4: 16px;
  --cs-control-height: 32px;
  --cs-radius-sm: 4px;
}

.property-section {
  border-block-start: 1px solid var(--cs-border);
  &__header {
    display: flex;
    align-items: center;
    gap: var(--cs-space-2);
    padding: var(--cs-space-3);
  }
  &__toggle { flex: 1; min-inline-size: 0; }
  &__content { padding: 0 var(--cs-space-3) var(--cs-space-3); }
  &__add { flex: none; }
  &--invalid { border-block-start-color: var(--cs-danger); }
}
```

Example reusable React contract:

```tsx
interface PropertySectionProps {
  id: string;
  title: string;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  onAdd?: () => void;
  children: React.ReactNode;
}

function PropertySection({ id, title, expanded, onExpandedChange,
  onAdd, children }: PropertySectionProps) {
  return (
    <section className="property-section">
      <div className="property-section__header">
        <button type="button" className="property-section__toggle"
          aria-expanded={expanded} aria-controls={`${id}-content`}
          onClick={() => onExpandedChange(!expanded)}>
          {title}
        </button>
        {onAdd && <button type="button" className="property-section__add"
          aria-label={`Add ${title}`} onClick={onAdd}>+</button>}
      </div>
      <div id={`${id}-content`} className="property-section__content" hidden={!expanded}>
        {children}
      </div>
    </section>
  );
}
```

This is a contract example, not the complete production component. Use shared Button/IconButton, keyboard semantics, focus management and appropriate heading structure in the final implementation. Use stable unique IDs. BEM class modifiers represent visual variants, not duplicated domain state. No JSX inline application styling. Runtime geometry, timeline positioning and third-party positioning adapters may require computed values; isolate and document those exceptions as specified in `01-TECH-STACK.md` rather than banning functional rendering.

## 20. Figma-ready design documentation

This Markdown file defines the design system for coding and a future Figma component library; it is not an actual Figma file. If translating to Figma, create semantic variables for colors, spacing, dimensions and typography, with dark theme mode. Build Auto Layout components and variants for buttons, inputs, property rows, sections, action cards, layer rows, navigation, clip types, dialogs, thumbnails and timeline controls. Use descriptive component names mirroring code where practical. Document default/hover/focus/selected/disabled/invalid/loading/mixed states. Keep icons and text editable. Use consistent constraints and responsive examples rather than flattened screenshots.

Suggested Figma pages: Foundations; Components; Inspector Patterns; Timeline Patterns; Scene Workspace; Design Workspace; Interaction States; Accessibility & QA. This is optional documentation work, not a dependency on a Figma runtime or plugin in the Studio application.

## 21. Component development sequence

1. Audit existing CSS, UI primitives and approved shell; map reusable components and conflicting styles.
2. Establish semantic tokens and base typography/focus, migrate shared primitives without replacing working domain logic.
3. Implement navigation, panel resizing, contextual toolbar, overflow and save status.
4. Implement PropertySection/PropertyRow, numeric inputs, sliders, segments, color and thumbnail pickers.
5. Integrate a sample Scene inspector for a shape and character; demonstrate actual data updates and history.
6. Add shared action cards, plus menus, mini timing and keyframe controls; test Motion and Appearance cases.
7. Apply component system to Scene/Object Timeline, activity states and Data/Mapping.
8. Apply same system to Design tools, layers, vector properties and pose strip.
9. Build Storybook coverage, accessibility checks, visual regression and browser workflow tests.

Avoid generating every visual variant at once without a working vertical slice. The sample inspector must use real mock-service/domain data and shared commands, not isolated local demo state pretending to be the application.

## 22. Acceptance criteria and QA

- [ ] Exactly two main modes, one left contextual panel and no permanent right sidebar.
- [ ] Canvas remains spacious; panels resize/collapse and restore selection/context.
- [ ] Shared tokens control color, typography, spacing, dimensions and states; no scattered duplicate theme constants.
- [ ] Motion plus opens applicable actions; selecting one opens compact visual configuration, not a page of generic fields.
- [ ] Appearance, pose, animation and activity controls reuse the same component patterns.
- [ ] Direct manipulation and exact keyboard/numeric editing both work; gesture history follows the persistence specification.
- [ ] Unsupported controls are hidden or clearly disabled with reasons; no nonfunctional controls marked complete.
- [ ] Timeline uses V/I/A labels and object-level FX indicators; internal action edits update the same data as inspector.
- [ ] Design Mode hides lesson-specific controls and shows poses only for character artwork.
- [ ] Interaction States show only applicable feedback states; test runtime does not mutate authored values.
- [ ] Contrast, focus, accessible names, keyboard navigation, reduced motion and pointer targets are checked.
- [ ] Tamil/Unicode labels, long text, mixed values, missing assets and error messages render correctly.
- [ ] 1920×1080, 2560×1600 and 1024px desktop layouts are tested, including panel resizing and browser zoom.
- [ ] Storybook covers reusable primitives and meaningful variants; Playwright verifies real editor flows; visual regression snapshots cover approved screens.
- [ ] Save/reload and undo/redo preserve actual edited values; no UI-only fake success.
- [ ] No inline application styles or unnecessary dependencies; geometry exceptions remain isolated.

## 23. Codex handoff and decision boundaries

Read previous architecture, model and persistence specifications before implementing this design system. Preserve working features and shared engine boundaries. Inspect existing components before adding new ones. Make incremental changes, run typecheck/lint and relevant tests, and report incomplete functionality honestly. Keep screenshots and Storybook examples aligned with real components. Never infer a second project model from a UI layout. If a later approved feature requires changing a design-system pattern, update the shared pattern and its consumers rather than fork it.

Approved direction: dark navy/purple theme, React/TypeScript, SCSS/BEM, two modes, left-only contextual management, spacious canvas, bottom timeline in Scene Mode, advanced artwork tools in Design Mode, visual-first controls and no complex form-heavy inspector. Proposed details in this document: exact semantic token additions, typography and dimensions, contrast variants, animation timing, component names, breakpoint handling and Figma page organization. Validate these with the approved Stitch screen and actual repository before finalizing. No source repository or editable Figma file was audited or modified by this document; visual sketches are structural examples, not implementation results.
