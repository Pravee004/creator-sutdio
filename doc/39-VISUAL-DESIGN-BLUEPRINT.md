# Canopy Studio — 39: Visual Design Blueprint

**Version:** 1.0 · Supplemental visual implementation specification

**Audience:** Codex, UI/UX designers, React engineers, visual QA.

**Purpose:** Refine the existing Studio into a precise professional creative editor without replacing its approved workspace or breaking working functionality.

**Sources:** [Master](00-MASTER-SPECIFICATION.md), [Design System](05-DESIGN-SYSTEM.md), [Workspace](06-STUDIO-WORKSPACE-UI.md), [Scene Mode](07-SCENE-MODE-UI.md), [Design Mode](08-DESIGN-MODE-UI.md), [Properties](09-PROPERTY-PANEL-SYSTEM.md), [Timeline](15-TIMELINE-SYSTEM.md), [Quality](37-TESTING-AND-QUALITY.md). This blueprint applies their visual contracts. New dimensions, example compositions and review rubrics below are proposed refinements, not measurements of the current application. No current application screenshot or repository was available when writing this document. It is not a completed UI audit.

## 1. Mandatory implementation brief

The current overall UI structure is acceptable to the product owner, but the reported visual appearance is too basic and functionality is incomplete. Begin by inspecting the actual repository and browser screenshots. Improve existing components in place where practical. Do not infer individual defects from this report alone.

- React is the only frontend framework. TypeScript (TS/TSX), SCSS, BEM, reusable components, controlled inputs, shared engines. No Angular, AngularJS, Vue, JSX-only JavaScript migration, or additional frontend framework.
- Exactly two modes: Scene and Design. Video and interactions coexist in Scene.
- One contextual left panel and a narrow navigation/tool rail. No permanent right inspector.
- A large central editing surface, context toolbar and bottom timeline; Design has an isolated artboard and conditional character pose strip, not a scene timeline.
- Adult creator chrome is restrained; children's authored lesson content can be colorful.
- Every real control must use existing selectors, commands, persistence and runtime contracts. A beautiful but inert interface fails acceptance.
- Do not implement a separate theme or replace the canonical data model merely to change presentation.
- Documents 00–38 retain authority over feature semantics. This file supplies visual refinements; changes to approved architecture require explicit product direction.

## 2. Visual direction: professional creative editor, not a dashboard

Use the following reference vocabulary, not literal copies of competing products. These are conceptual references; no external screenshot has been inspected or licensed as a design asset for this blueprint.

| Reference | Adopt | Do not copy |
|---|---|---|
| Figma | Dense but readable inspectors, subtle selection, compact input rows, layer hierarchy | Branding, right-sidebar placement, exact icons or proprietary artwork |
| Premiere Pro | Track hierarchy, synchronized ruler, clip handles, waveforms, transport grouping | Multiple competing timeline panels or editing tools not supported by Canopy |
| Illustrator | Artboard focus, contextual vector tools, precision fields, swatches | Overcrowded toolbars or unsupported geometry commands |
| Rive | Character preview, animation editing, clear visual relationships | A separate animation state-machine system duplicating Mapping |

Premium means visual hierarchy, coherent alignment, stable dimensions and actual responsive interaction. It does not mean gradients, glass, shadows, large cards, huge headings, ornamental badges or extra sidebars. Prefer flat surfaces and deliberate whitespace. Do not place a card inside another card inside an inspector. Use one restrained accent. Avoid marketing typography in editor chrome. Avoid emojis as toolbar icons; use Lucide React and a small set of purpose-built tool SVGs. Lesson artwork is independent of editor icons.

## 3. Reference composition and layout geometry

All dimensions are CSS pixels, not physical display pixels. The following coordinates are proposed reproducible screenshot fixtures at 100% browser zoom; the app must use flexible layout, not fixed absolute positions. Use document 05 tokens as the source of truth. Panel sizing is session UI state, not authored lesson data.

| Region | 1920 × 1080 reference | 1440 × 900 reference | 1024 × 768 reference |
|---|---:|---:|---:|
| App bar | 52 high | 52 | 52 |
| Scene navigation rail | 52 wide | 52 | 52 |
| Left contextual panel | 320 wide | 320 | 280 or collapsed |
| Main toolbar | 40 high | 40 | 40 + overflow |
| Timeline default | 288 high | 256 | 240 |
| Remaining main width | 1548 | 1068 | 692 (panel open) |
| Canvas viewport height (no states) | 700 | 552 | 436 |
| Canvas viewport height (80px states strip) | 620 | 472 | 356 |

At 2560 × 1600, retain the same chrome typography, rail and panel widths. Grow canvas and timeline (approximately 25–30% available editing height), not every icon. Timeline resizing is constrained by a usable canvas and timeline; restore controls must remain accessible. At 1024, offer collapse, toolbar overflow and independent scroll before shrinking type. No global horizontal scroll. The canvas and timeline may scroll/pan intentionally.

### Scene workspace — reference wireframe

```text
┌─52px app bar─────────────────────────────────────────────────────────────┐
│ Canopy / The Number Workshop / Saved     [ Scene | Design ]  ↶ ↷ Export Preview │
├─52─┬────320px contextual panel────┬─40px contextual toolbar──────────────┤
│    │ Properties               ··· │ Scene 02 / Count apples     Fit 100% │
│Sc  │ [Hen thumbnail] Hen 01      ├──────────────────────────────────────┤
│Ly  │ ─────────────────────────── │                                      │
│As  │ Position & Size          ⌄  │       ┌──────────────────────┐       │
│Ac  │ [ X 24% ] [ Y 56% ]         │       │ Count the apples     │       │
│Da  │ [ W 128 ] [ H 128 ] [lock]  │       │ Hen / apples / basket │       │
│Pr  │ Transform               ⌄  │       └──────────────────────┘       │
│Ma  │ [ 0° ] [flip H] [flip V]    │            pasteboard                │
│    │ Appearance               ⌄  ├──────────────────────────────────────┤
│    │ Fill                     +  │ Interaction States (only if selected)│
│    │ Stroke                   +  ├─ Scene 02 / Timeline ── transport ──┤
│    │ Poses                    ⌄  │ track header │ 0s  2s  4s  6s  8s    │
│    │ Animations               +  │ V2 Apples    │    [Apples FX────]    │
│    │ Motion                   +  │ V1 Hen       │ [Hen FX──────────]    │
│    │ Move  0.0–2.0s          ··· │ I1 Count     │           [Count]     │
│    │ Appearance Actions       +  │ A1 Narration │ [real waveform──]     │
└────┴─────────────────────────────┴──────────────────────────────────────┘
```

The artboard fits into the available content rectangle with 32px preferred padding, 16px constrained minimum. Calculate fit scale from actual project aspect ratio and viewport dimensions. For a 16:9 project at 1920 × 1080 with 700px canvas viewport height, a 32px inset yields a maximum artboard height of 636px and width of about 1131px, centered within the 1548px editing area. Do not hardcode this artboard size. Fit, zoom, pan and selection use one camera transform. An authored background is content, not the pasteboard.

### Design workspace — reference wireframe

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ Canopy / The Number Workshop         [Scene | Design]    Cancel  Apply & Return │
├─48─┬────320px contextual panel────┬─40px contextual toolbar──────────────┤
│Sel │ Layers | Properties | ...   │ Hen / Default Pose     Fit    100%    │
│Node│ Hen                          ├──────────────────────────────────────┤
│Pen │   Head                       │                                      │
│Shp │   Eye                        │         ┌──────────────────┐         │
│Br  │   Body                       │         │ editable vector  │         │
│Txt │   Wing                       │         │ hen artboard     │         │
│Gr  │   Feet                       │         └──────────────────┘         │
│... │                              │                                      │
│    │                              ├── Character poses (characters only) ─┤
│    │                              │ [Default] [Walk 1] [Walk 2] [+ Pose] │
└────┴─────────────────────────────┴──────────────────────────────────────┘
```

Use a single contextual panel with Layers, Properties, Colors, Artboard and Poses destinations. Artboard backdrop may be light, transparent checkerboard or authored color; outside area remains dark. Do not show Scene controls in Design. Object and background artwork omit the pose strip and reclaim its space. Apply & Return is a real draft commit; Cancel follows dirty draft protection. A create-new context offers Character / Object / Background with compact visual tiles only when no artwork is selected.

## 4. Canonical color and typography implementation

Reuse semantic variables from 05. Do not add near-identical aliases unless a component needs a distinct semantic role. The table is a practical reference, not a new palette.

| Semantic variable suffix | Value | Role |
|---|---|---|
| bg-workspace | #14141C | shell |
| bg-canvas | #101017 | pasteboard |
| bg-panel | #1C1C26 | inspector and timeline |
| bg-elevated | #242430 | menus, track headers |
| bg-input | #181820 | editable fields |
| bg-hover | #2C2C3A | hover |
| bg-selected | #3D3459 | selected surface |
| border | #343440 | dividers |
| border-strong | #505063 | structural boundaries |
| accent | #8B7CF6 | active controls |
| accent-strong | #B6A5FF | selection/focus |
| on-accent | #14141C | foreground on accent |
| text | #F2F2F5 | primary |
| text-secondary | #9B9BAA | labels |
| text-muted | #6F6F80 | disabled/decorative only |
| success | #56B89D | saved/correct |
| warning | #E5B65D | caution |
| danger | #E57373 | error |
| info | #91B7F8 | information |
| clip-visual | #51447C | visual clip |
| clip-interactive | #66532E | activity clip |
| clip-audio | #305B54 | audio clip |

Prefix suffixes with `--cs-` (as in 05). Inspect actual computed styles before creating tokens. Primary accent button text uses on-accent, not white by habit. Keep critical text and icons contrast-checked. Never convey correctness, disabled status or selection with color alone. Keep borders thin; shadows only for floating surfaces.

| Text role | Font size / line height | Weight |
|---|---|---|
| Project title | 15 / 22 | 600 |
| Panel title | 14 / 20 | 600 |
| Section title | 13 / 18 | 600 |
| Row label | 13 / 18 | 400–500 |
| Input value | 12 / 16 | 400–500 |
| Metadata/ruler | 11–12 / 16 | 400 |
| Dialog title | 18 / 26 | 600 |

Use Inter and system fallback; ensure Tamil shaping through licensed Unicode fallbacks. Tabular numerals for time and quantities. Sentence case. Do not use 10px labels to squeeze excessive controls. Test zoom and font loading. Text remains selectable where useful, never flatten UI into screenshots.

## 5. Component dimensions and layout primitives

| Primitive | Proposed visual target |
|---|---|
| Standard icon | 18px, consistent 1.75–2 stroke |
| Icon hit area | 32×32, minimum 24×24 where unavoidable |
| Primary button | 36px height, 12–16px horizontal padding |
| Secondary / ghost | 32px height |
| Input / segment | 32px, compact 28px |
| Row | 32px; 44–48px for two lines |
| Section header | 32px; title left, add/expand right |
| Panel header | 44px; stable while body scrolls |
| Panel padding | 12–16px |
| Intra-control gap | 4–8px |
| Section gap | 12–16px or 1px divider |
| Input/clip radius | 4px |
| Popover radius | 6px |
| Dialog radius | 8–10px |
| Track row | 36px adjustable |
| Asset tile | 64–88px thumbnail plus label |
| Pose thumbnail | 72×64px plus label |

Use 4/8/12/16/24/32 spacing grid; avoid arbitrary 17px and 23px gaps unless necessary optical alignment. Align numeric field baselines and icon centers. Use CSS Grid for two-column field rows with minmax(0,1fr), not nested fixed widths. Inputs need visible labels, explicit units, mixed state, bounds and keyboard adjustment. Sliders need numeric companions. Selected row and active tool have a subtle tinted surface and stronger foreground, not a thick purple box. Menus open near the trigger and collision-adjust to remain visible. Focus ring remains visible against selection. Disabled state is truthful and has a reason when discoverable. Loading does not shift widths.

## 6. Application shell details

Top bar: three stable zones. Left project identity, editable project name and SaveStatus. Center two-option mode switch. Right undo, redo, export and preview; Design substitutes draft controls and Apply & Return. Keep main action visible at constrained widths; lower priority items move into accessible overflow. Do not put a giant application logo or page title above the editor. Use actual saved revision, not a static green dot. Save failure opens recovery affordance. Mode switch obeys dirty artwork confirmation.

Scene rail: Scenes, Layers, Assets, Activities, Data, Properties, Mapping. Use consistent 18–20px glyph, optional short label and tooltip. Rail selection changes contextual panel only; keep object selection and scroll context where applicable. Properties may be opened explicitly after picking an object. The rail never scrolls the canvas.

Left panel: sticky 44px heading, optional search/filter row, scrollable body, conditional bottom action area only when confirmation is necessary. Resize grip 4px visual with expanded hit region and keyboard option. No nested scroll for every section. Collapse restores available canvas area and remembers width. Selected entity header shows thumbnail, editable name and type; use overflow for rare actions. Show empty state as a short sentence and relevant action, not decorative illustration.

Canvas toolbar: breadcrumb, current tool group, selection-dependent commands, zoom/fit on right. Use separators between tool groups. Avoid showing unsupported controls. Layer/tree navigation remains available even when panel changes. Workspace uses CSS grid or flex with min-width:0 and min-height:0 on scroll regions. Artboard and timeline have independent clipping. No absolute overlay should intercept unrelated pointer events.

## 7. Scene panels: exact visual recipes

### Scenes

Use vertically stacked compact rows, not large dashboard cards. Thumbnail 80×45 for 16:9 scene, name on first line, actual authored duration on second, reorder handle and overflow. Active scene uses subtle selected background. Add Scene in panel header. Duplicate, delete and reorder execute commands and reference checks. Empty scene uses valid backdrop placeholder. A 320px panel with 12px insets leaves 296px inner width: thumbnail + 8 gap + flexible label + 32px menu. Truncate only label, not actions. Search optional for long projects.

### Layers

Single tree with 32px base rows, 12–16px indentation per depth, disclosure caret only on expandable nodes. Leading type/thumbnail, flexible name, visibility, edit lock and optional overflow. Selected row spans usable width. Hidden/locked states remain distinguishable. Use actual layer order; group collapse does not change composition. Rename inline with Escape cancel. Drag reorder preview, valid parent target highlight, then one command. Eye and lock semantics must match timeline. Avoid separate cards per layer, 60px rows and redundant metadata.

### Assets

Search, category tabs or compact filter, then two/three-column thumbnail grid depending width. Use known transparent vector/raster previews over a neutral tile, not random illustrative photos. Tile displays name and optional type; thumbnail ratio consistent without stretching. Selected state subtle. Add/import visible; drag to canvas or accessible Add to Scene. Missing thumbnail uses type icon and label, not broken image. Loading skeleton has same geometry. Asset edits respect shared-reference policy. Never delete from library just because scene instance is removed.

### Activities

Two-column catalog with small template illustration/diagram, icon, activity title and one-line description. Tile height about 90–112px; avoid 12 oversized marketing cards. All 12 categories from 22–34, with search and template choice in context. Unsupported entries clearly state unavailable with reason. Selecting a template opens visual participant assignment and confirm/cancel, not a long generic schema form.

### Data

Compact tabs or section groups for Variables, Lists, Timers and built-ins according to 20. Rows show name, type icon, scope and authored initial value; runtime values are separately labeled in Test/Preview. Add menu opens focused type setup. Dynamic Display is placed on canvas, bound to stable ID. Do not show dashboard score KPI tiles in creator panel. No shadow duplicate score store.

### Mapping

Left panel lists rules with trigger, short guard summary, action count and enabled state. Open expanded Mapping in main editing region; return restores canvas and timeline viewport. Nodes use consistent 6px radius, 1px borders, 12px padding, concise title and actual trigger/action labels. Use ports and branches with labels and differentiated line patterns, not color alone. Node positions are layout metadata; edges reflect canonical rules. No freeform executable graph. Graph viewport pan/zoom should not move authored objects. Selected node opens focused editor in same contextual left panel.
