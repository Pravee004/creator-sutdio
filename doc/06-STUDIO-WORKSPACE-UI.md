# Canopy Studio — 06: Studio Workspace UI

**Status:** Approved layout direction; detailed engineering defaults proposed for implementation.  
**Audience:** Codex, frontend engineers, UI/UX designers.  
**Dependencies:** `01-TECH-STACK.md`, `02-SYSTEM-ARCHITECTURE.md`, `03-DATA-MODELS.md`, `04-STATE-AND-PERSISTENCE.md`, `05-DESIGN-SYSTEM.md`.  
**Related specifications:** `07-SCENE-MODE-UI.md`, `08-DESIGN-MODE-UI.md`, `09-PROPERTY-PANEL-SYSTEM.md`, `15-TIMELINE-SYSTEM.md`, `21-MAPPING-AND-EVENTS.md` (planned).

## 1. Objective

Implement a premium, spacious desktop creative workspace for making animated educational videos, interactive lessons and custom vector artwork. The approved layout is a single application shell with left-side navigation and contextual management panels, a large editing surface, and a bottom contextual editing region. The right side must remain available for the canvas, not a permanent inspector.

The workspace is an adult creator tool, not the student-facing lesson UI. Professional appearance must result from consistent proportions, precise controls, typography and restrained surfaces rather than dashboards, decorative cards or large form fields. Use the existing Canopy palette and component tokens from document 05. Do not create a second theme in this file.

### 1.1 Non-negotiable requirements

- Exactly two primary editor modes: **Scene** and **Design**.
- Video and interactive content are authored in the same Scene Mode.
- Primary management and property panels are on the left; no persistent right inspector.
- Only one primary contextual management panel is visible at a time by default.
- The canvas occupies remaining workspace width and height; neither scene content nor artwork is distorted by resizing the shell.
- Scene Mode includes the Scene/Object Timeline in the same bottom region; Interaction States appear only in the appropriate activity context.
- Design Mode isolates artwork; the scene timeline, activities, audio, data and Mapping are absent.
- When no artwork is selected, Design Mode supports creating a new character, object or background.
- Property controls must be visual-first and progressively disclosed, never generated as a long schema-to-form dump.
- Use React, TypeScript, reusable components, BEM/SCSS, mock services and functional local persistence per documents 01–04.
- No inline application styling, duplicate workspace stores, duplicate timeline engines or disconnected mock controls.

## 2. Workspace regions and responsibilities

```text
SCENE MODE
┌─────────────────────────────────────────────────────────────────────────┐
│ Logo / Project / Save     Scene | Design      Undo Redo  Export Preview │
├────────┬───────────────────┬────────────────────────────────────────────┤
│ Nav    │ Active left panel │ Scene breadcrumb / Contextual toolbar     │
│ rail   │                   ├────────────────────────────────────────────┤
│ Scenes │                   │                                            │
│ Layers │                   │               Large scene canvas           │
│ Assets │   Scrollable      │                                            │
│ Activity   content         │                                            │
│ Data   │                   ├────────────────────────────────────────────┤
│ Props  │                   │ Viewport / playback controls               │
│ Mapping│                   ├────────────────────────────────────────────┤
│        │                   │ Interaction States (only when relevant)    │
│        │                   ├────────────────────────────────────────────┤
│        │                   │ Scene Timeline or Object Timeline          │
└────────┴───────────────────┴────────────────────────────────────────────┘
```

The rail and contextual panel extend vertically below the top bar. Timeline occupies the width of the editing column, not the left inspector. This preserves the approved layout and permits the left panel to remain readable while editing time. A future optional expanded timeline view may occupy more width only as a deliberate user action; it is not a default third workspace.

| Region | Owner | Responsibility |
|---|---|---|
| Application bar | Shared shell | Identity, save status, mode, global actions |
| Navigation rail | Workspace navigation | Choose a single contextual management panel |
| Left panel | Panel host | Scene, layer, asset, activity, data or property management |
| Editing toolbar | Active workspace/tool | Contextual canvas editing operations |
| Viewport | Renderer adapter | Scene or artwork with editor-only overlays |
| Viewport controls | Shared viewport UI | Zoom, fit, grid, guides and playback where appropriate |
| Bottom context | Active workspace | Timeline, Interaction States or character poses |
| Mapping surface | Scene workspace | Advanced graph editing within the main editing area |
| Overlay host | Shared shell | Menus, pickers, dialogs, notifications and focus restoration |

Do not create separate page layouts for each activity. Changes in selected content change panel contents, tool commands and contextual overlays, not the overall geometry of the application.

## 3. Layout metrics and responsive constraints

Document 05 owns typography, colors, spacing and component tokens. Use its defaults rather than hard-coded duplicated values.

| Region | Default | Behaviour |
|---|---:|---|
| Top bar | 52px | Fixed within shell; 48–56px acceptable |
| Navigation rail | 52px | Narrow icon-first variant when constrained |
| Left panel | 320px | Adjustable 280–420px; collapses entirely |
| Scene contextual toolbar | 40px | Overflow lower-priority commands |
| Design drawing tool rail | 44–48px | Compact grouped tools |
| Timeline | 25–30% editing height | Initially 240–320px on typical desktop; resizable |
| Timeline track row | 36px | Adjustable within supported bounds |
| Interaction States | Content-dependent | Compact thumbnail strip; collapsible |
| Character pose strip | Content-dependent | Horizontal thumbnail scrolling; character only |
| Separators | 1px | Shared border token; no heavy outlines |

Reference desktop sizes: 1920×1080 and 2560×1600 CSS-pixel design references. Minimum supported authoring width: 1024px. Test 1440×900, 1280×720 and 1024×768 as representative constrained workspaces. Screen resolution is not project artboard resolution. Preserve the artboard aspect ratio at every viewport size.

Use a root grid with a top row and minmax(0, 1fr) content row. Workspace body uses a rail, optional left panel and minmax(0, 1fr) editing column. Editing column uses a toolbar, flexible viewport, optional bottom strip and bottom panel. Set min-width/min-height: 0 on flex/grid children to permit correct overflow. Never rely on body-level horizontal scrolling to expose controls.

Proposed resize policy: preserve a usable editing column before enforcing the usual left panel minimum; if both cannot fit, offer panel collapse or an explicitly temporary overlay. On short viewports allow the timeline to collapse to a compact header, and collapse the optional Interaction States strip before losing the canvas. Never silently discard a panel's state. Compute bounds from measured available content space, not fixed screen dimensions. At high browser zoom, preserve core navigation and offer deliberate scrolling/overflow instead of scaling the entire application down.

At widths below the supported authoring range, present an understandable desktop-editor limitation or a tested compact fallback. The learner player is a separate responsive product and must not inherit this limitation.

## 4. Top application bar

### 4.1 Scene context

Left: Canopy logo/project navigation, editable project title and genuine save status. Center: Scene | Design segmented switcher. Right: Undo, Redo, project settings, Export and prominent Preview.

- Project title is inline-editable with Enter to commit and Escape to cancel; empty or invalid names produce a concise inline error.
- Logo/back-to-projects navigation checks pending authored changes and design drafts via the persistence coordinator.
- Save state derives from document 04: Unsaved changes, Saving, Saved locally, Couldn't save, Recovered draft. Never show Saved locally before a successful persistent write.
- Undo/Redo reflect the currently relevant history and disabled state; expose descriptive tooltip labels when possible.
- Export opens a contextual export entry point, not a second editor mode. Preview opens the shared lesson runtime in a preview surface or route, not another authored project.
- Project settings may use a compact popover or focused dialog for resolution, aspect ratio, language and related settings; do not embed a settings form in the top bar.

### 4.2 Design context

Show artwork identity and type, shared mode switch, draft Undo/Redo, artwork settings and primary Apply & Return. Provide explicit Cancel/Discard behaviour. Do not present scene video Export and Preview as the primary actions while editing an isolated artwork draft. Artwork export, if supported, is an artwork-specific command with its own scope.

Keep the switcher in a consistent location between modes. Use a responsive grid or equivalent layout to center it without overlapping long project titles. Truncate long identity labels visually with full accessible names and a way to view the complete text. On narrow screens move low-priority actions to overflow; preserve mode switch and primary action.

## 5. Scene navigation rail

| Item | Suggested icon | Panel content |
|---|---|---|
| Scenes | Panels / film | Scene thumbnails, order, duration and scene commands |
| Layers | Layers | Nested scene objects and groups |
| Assets | Images | Reusable media and artwork |
| Activities | Puzzle / pointer | Activity types and templates |
| Data | Database | Variables, lists, timers and dynamic display |
| Properties | Sliders horizontal | Contextual inspector |
| Mapping | Workflow | Events, conditions and action graph entry |

Use Lucide icons with consistent 16–20px visual size, adequate targets and tooltips. Rail items are navigation buttons with accessible selected state, not links that reload the editor. Use a subtle active purple background and label or icon emphasis; do not rely on color alone. Short labels may be displayed when space permits. A collapse affordance remains reachable when the panel is closed.

Selecting a different rail item replaces the active panel; it does not reset scene selection, playhead, authored actions or undo history. Clicking the active rail item may toggle panel collapse; define and test one consistent behaviour. Reopening restores the previous panel scroll/context when still valid. A rail item is not disabled simply because no object is selected: Properties can show scene-level controls or a useful empty state.

The Properties shortcut and a contextual Open Properties action allow fast access from a selected object. Single-click selection must not forcibly switch the left panel every time; creators browsing assets or layers should remain in their chosen panel. Explicit Edit Motion, Edit Activity or similar commands may activate the inspector with a precise section focused. Restore focus to the initiating control when the contextual task ends where appropriate.

## 6. Shared contextual panel host

Implement one panel host with registry-based content resolution. It owns the shell header, optional back breadcrumb, title, contextual add/search/overflow actions, scrolling content area, optional footer and resize/collapse controls. Individual feature panels provide contents rather than independent shell implementations.

Header remains accessible during vertical scroll. Use a sticky header only within the panel scroll context. Footer actions are reserved for meaningful commit/create/test operations; avoid sticky buttons for every minor property. Do not nest many independent scrolling regions. Preserve reasonable scroll position when editing a field or adding an action; scroll to a newly opened contextual editor only when useful.

### 6.1 Resize and collapse

- Provide a narrow, discoverable divider with visible hover/drag/focus state and an adequate hit target.
- Support pointer dragging and keyboard increments; expose separator semantics and current size where applicable.
- Resize updates workspace preferences only, not authored lesson data or undo history.
- Do not recalculate authoring geometry from the panel size. Resize the renderer viewport and recompute its view transform.
- Persist validated panel widths per workspace. Clamp saved values to current viewport bounds on restore.
- Keep selection and draft data when a panel closes; cancel only transient pickers or gestures that cannot safely continue.

### 6.2 Panel-specific visual patterns

| Panel | Main presentation | Avoid |
|---|---|---|
| Scenes | Thumbnail list, compact duration and options | Full-size dashboard cards |
| Layers | Indented tree, icons, lock/visibility | Flat list that loses group structure |
| Assets | Search, category filters and thumbnail grid | Long text-only asset dropdowns |
| Activities | Compact visual templates and categories | Repeated activity setup forms |
| Data | Named variables with type/value previews | Spreadsheet-like form for every variable |
| Properties | Expandable contextual sections | All schema fields visible simultaneously |
| Mapping | Compact rule summaries and Open Mapping | A second competing rule editor |

Empty states should contain one relevant next action. Loading and error states preserve shell geometry. A missing asset reference should show a repair/replace action instead of hiding the object or generating fake content.

## 7. Scene canvas and contextual editing tools

The central editing surface is the primary creator workspace. Use a restrained dark surround and a lesson artboard with independent content background. For the reference project, display a 16:9 lesson named The Number Workshop with a friendly hen, individual apples, basket and editable educational text. These are mock fixtures, not hard-coded content inside the canvas component.

### 7.1 Toolbar

Scene tools: Selection, Direct Selection, Text, Shape, Line/Arrow, Crop, Hand and Zoom. Group related tools into expandable tool menus where appropriate. Show active tool, shortcut and accessible name. Advanced Pen, Node editing, Pathfinder and other detailed artwork operations belong to Design Mode, not this toolbar.

Contextual commands appear by selection capability: group/ungroup, alignment and distribution, duplicate, lock, flip, crop, Edit in Design. Do not show a permanent row of disabled controls for unsupported operations. Keep frequent commands visible and use overflow for less frequent operations. A tool switch finishes or cancels an active gesture using documented command semantics.

### 7.2 Viewport and coordinate contract

Canvas layout uses project dimensions; viewport uses available CSS pixels; rendering uses device pixel ratio where appropriate. Keep these coordinate systems separate. Use the shared geometry adapter to transform pointer positions into artboard/object coordinates. Account for pan, zoom, scroll and nested transforms. Never store raw screen positions as authored object positions.

Support Fit, zoom percentage, pan, grid, guides, artboard dimensions and a focus-canvas command. Fit recalculates scale from available viewport with margins; manual zoom preserves a meaningful focal point when panels resize, where practical. Use a common transform for selection bounds, hit testing, motion paths and overlays. Canvas and timeline zoom are independent preferences.

Canvas selection handles, smart guides, correct-answer markers, motion paths, control points, bounding boxes and drop targets are editor overlays. They must not appear in normal learner preview or export. Actual authored interactive indicators are separate runtime content.

### 7.3 Selection and direct manipulation

- Single click selects a supported object; marquee and modifier selection support multiple objects.
- Group editing and direct selection must be deliberate; provide a breadcrumb or clear exit from nested editing.
- Lock prevents editor manipulation, not automatically runtime input or visibility. Respect separate domain flags.
- Drag/resize/rotate use transient feedback and one validated commit per completed gesture.
- Canvas role/target picking for actions and activities uses temporary overlays, selected count, clear confirm/cancel and an accessible list alternative.
- Escape cancels the current picking or manipulation operation before clearing selection.
- Preview overlays are derived from editor state and must not mutate canonical artwork.

## 8. Properties panel — layout integration

The Properties panel is located in the left contextual host. It reads the current selection and capabilities from shared selectors. A selected object may expose Position & Size, Transform, Appearance, Fill, Stroke, Effects, object-specific sections, Motion and Appearance Actions. Characters additionally expose Poses and Animations. Unsupported sections are omitted, not rendered as inert controls.

When no object is selected, show scene-level properties such as name, backdrop and applicable settings. For multiple selected objects, show common compatible controls and a Mixed value state; never present the first selected object's value as a shared value. Activity selection displays the activity-specific inspector; audio clip selection displays audio controls; action selection displays that action's configuration and timing. Detailed applicability belongs to document 09.

### 8.1 Visual-first hierarchy (mandatory)

```text
Properties                         ···
[thumbnail] Hen 01 / Character
──────────────────────────────────────
Position & Size                     ▾
 X  24%         Y  56%
 W  128         H  128       [lock]
Appearance                          ▸
Fill                                +
Stroke                              +
Effects                             +
Poses                               ▸
Animations                          +
Motion                              +
 [move] Move       0.00–2.00s     ···
 [rotate] Rotate   2.00–3.00s     ···
Appearance Actions                  +
```

Section names and exact control support depend on object type. A plus icon adds an applicable entry; a chevron expands/collapses a section. If a section supports both operations, provide separate accessible controls with distinct meaning. Selecting an action row opens a focused editor inside the same panel, with a back breadcrumb, summary and contextual timing controls. Do not require modal dialogs for routine edits.

Use visual direction buttons, speed segments, angle presets, sliders with numeric alternatives, swatches, thumbnail pickers, easing curves, mini timelines and direct canvas manipulation. Dropdowns are acceptable for longer option sets or where text selection is clearest. Group related fields horizontally when they remain readable; advanced settings are progressively disclosed. A compact inspector is not an excuse for inaccessible icon-only controls or unreadably small type.

The UI must not bind every data model field automatically into a form. Registries define applicable sections and custom editor composition; models provide validation and data contracts. Changes dispatch the same commands used by the timeline and canvas. No independently persisted inspector values.

## 9. Scene Timeline and Object Timeline placement

Place the timeline in the bottom editing-column region. It must be visible for standard scene editing and collapsible for canvas-focused editing. Use the same shared TimelineShell in both timeline contexts.

```text
Scene 01 / Timeline                     00:02.400   [Play] [Zoom]
[Select] [Split] [Trim] [Snap] [Marker] [Add Track] [Hand]
Track headers       0s       2s       4s       6s       8s
V3 Apples           |    [Apple 01 fx] [Apple 02]             |
V2 Basket           | [Basket                              ]  |
V1 Hen              | [Hen character fx                    ]  |
I1 Activity         |                  [Counting           ]  |
A1 Narration        | [~~~~~~~~~~~~~~]                        |
A2 Music            | [~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~]  |
```

Show V/I/A categories in order with dynamic tracks. Use muted purple for visual clips, amber for interactions and teal for audio per document 05. Colors supplement labels/icons; do not encode meaning exclusively through color. Track labels, controls and time rows remain aligned through synchronized vertical scrolling. Ruler and track headers remain accessible while horizontally scrolling.

Single-click object clip selects its corresponding instance. Double-click or explicit Open Object Timeline enters its local timeline in the same panel. A breadcrumb returns to the scene timeline and restores relevant scroll and zoom. Object-level rows contain motion, appearance and character animation ranges/keyframes; the main visual clip remains one object clip. No separate main-scene Move, Rotate or Bounce clips.

Timing changes in any view are commands against canonical data. Scene playhead, object-local time and inspector timing labels must synchronize through the shared engine. Distinguish local and scene time explicitly. Selection must not accidentally seek; define intentional click/drag surfaces for selection and playhead positioning. Preserve trim, split, snapping, markers, track state and authored clip lifetimes as specified by document 15.

A resize handle above the timeline adjusts height without changing scene duration. Collapse retains the timeline header and an obvious restore affordance. Use shared keyboard-accessible resize controls. During drag, update lightweight preview geometry; commit authored clip changes only when gesture completes.

## 10. Interaction States and activity workspace

An interactive activity is a Scene Mode editing context, not a new mode or route. The rail, left panel and canvas remain in the same positions. Selecting an activity clip or explicit Edit Activity activates contextual activity controls. Existing scene objects are referenced for roles rather than duplicated just to render the activity editor.

Display the compact Interaction States strip between viewport and timeline when the selected activity supports feedback states. Example: Before, Correct, Incorrect, Hint and Completed. Other activity-specific states are defined by the interaction registry; do not force every activity into identical state labels. Thumbnails and labels show the current selection and whether actions are configured. Provide horizontal scrolling for additional states and a collapse affordance.

Selecting a state previews its authored feedback context and exposes associated action cards in the left inspector. Do not silently execute real scoring, permanently apply appearance changes or modify student progress when merely selecting a storyboard state. The shared runtime provides isolated Test Interaction behaviour. Test mode has a visible exit/reset control and restores editor selection and time on exit where valid.

Activity-specific tools appear in a floating toolbar or contextual toolbar: role selection, mark correct/incorrect, link targets, assign sequence, draw tracing path and similar operations. Avoid large forms for simple activities. All activity templates use the shared shell and property patterns. Detailed activity behaviour belongs to documents 22–34.

## 11. Mapping workspace integration

Mapping is a Scene Mode capability, not a third primary mode. Selecting Mapping in the rail opens a compact summary of relevant events, conditions and actions; Open Mapping expands the graph into the main editing region when detailed editing is needed. Use the same shell and left contextual panel. Do not place a permanent graph next to a tiny canvas.

Provide a clear return-to-canvas command, graph breadcrumb, zoom/fit, add node, connection affordances and contextual node properties. The graph may temporarily replace the canvas and bottom contextual area to maximize space; restore previous viewport/timeline layout on exit. Pause any active editor preview when entering full graph editing unless a deliberate tested workflow permits otherwise.

Mapping nodes and inspector action cards refer to the same canonical event/condition/action definitions. Graph layout positions are presentation metadata; graph connection changes that alter execution are authored commands. Do not maintain a second executable graph representation. Invalid links, missing targets or unsupported cycles display a repairable warning. Provide a keyboard/list-based alternative for essential rule operations.

## 12. Design Mode workspace

```text
DESIGN MODE — CHARACTER ARTWORK
┌─────────────────────────────────────────────────────────────────────────┐
│ Artwork name / Draft       Scene | Design        Undo  Redo Apply & Return│
├────────┬───────────────────┬────────────────────────────────────────────┤
│ Drawing│ Layers | Props    │ Tool-specific contextual toolbar           │
│ tools  │ Colors | Artboard ├────────────────────────────────────────────┤
│        │                   │                                            │
│ Select │ Active artwork    │                Isolated artboard            │
│ Node   │ panel             │                                            │
│ Pen    │                   │        Selected vector / Bézier nodes       │
│ Brush  │                   │                                            │
│ ...    │                   ├────────────────────────────────────────────┤
│ Swatch │                   │ Artwork viewport controls                  │
│        │                   ├────────────────────────────────────────────┤
│        │                   │ Character pose strip (character only)      │
└────────┴───────────────────┴────────────────────────────────────────────┘
```

Use the shared shell, tokens, viewport primitives, panel host and command patterns, but change the navigation and tools to artwork context. The Design drawing tool rail is a tool selector, not the Scene management rail with renamed labels. The left panel provides a compact tab/selector for Artwork Layers, Properties, Document Colors, Artboard and Poses where applicable. Keep one contextual panel visible; no right-side property sidebar. Panel selector may use overflow at narrow widths.

Drawing tools: Selection, Node Editing, Pen, Pencil, Brush, Shape, Line, Text, Gradient, Eyedropper, Eraser, Scissors, Hand, Zoom, Fill/Stroke swatches. Group related tools where appropriate. The contextual toolbar presents operations appropriate to the tool, e.g. node joining or smoothing. Advanced tool capability is defined by document 13; do not expose unimplemented controls as functional.

Artwork Layers lists nested vector elements and groups with name, visibility, lock, order and selection. Properties exposes applicable transform, fill, stroke, effects, gradient, Pathfinder, clipping mask and typography controls. Document Colors provides swatches; Artboard provides artwork bounds, registration and relevant settings. Do not include the Scene Asset Library, scene clips, actions, activities, Data, Mapping or audio controls.

For characters, show a horizontal pose strip beneath the isolated artboard. Poses can also be managed through the left panel, but both surfaces read the same pose collection and selected pose. The strip includes thumbnails, names, default pose indication, Add Pose and contextual options. Hide it for normal objects/backgrounds. Creating reusable pose sequences and applying animations remain Scene Mode responsibilities.

## 13. Mode switching and artwork entry flows

Scene and Design are workspace states in one editor session, not separate projects. Switching preserves the current project, valid scene selection, scene playhead and workspace preferences. Runtime playback pauses/stops safely on entry to Design; no audio or timers leak into the artwork workspace.

| Entry | Behaviour |
|---|---|
| Selected character | Open isolated character artwork and relevant pose context |
| Selected editable object | Open isolated object artwork |
| Selected backdrop | Open isolated background artwork |
| No selected artwork | Display Create New Artwork chooser |
| Unsupported/mixed selection | Explain unsupported scope and offer a valid single selection or new artwork |
| Raster-only artwork | Allow supported raster/placement edits; do not pretend independent vector parts exist |

The Create New Artwork chooser offers Character, Object and Background with concise explanations. After choosing, initialize a blank draft artboard with appropriate type defaults. It is not an asset library and does not create an authored asset until the relevant commit succeeds. Cancel returns without a ghost asset.

### 13.1 Apply & Return

Use the Design draft lifecycle from document 04. If editing shared artwork, make the scope of changes clear: update shared asset or detach/create an independent copy where supported. Never silently propagate changes to every scene. On Apply, validate draft geometry, references and pose registration, commit a single appropriate authored transaction, update renderer caches and return to the originating scene. Select the resulting instance/asset where appropriate. Creating new artwork should have an explicit Save to Library or Add to Scene outcome if the workflow supports both; choose a consistent default during feature specification, not an implicit insertion.

### 13.2 Cancel, mode switch and recovery

A clean draft can close immediately. A dirty draft must offer Apply, Discard or Continue Editing; the requested navigation proceeds only after a valid choice. If Apply fails, retain the draft and display the actionable error. Recovered drafts remain visibly uncommitted until applied. Closing a panel is not equivalent to discarding a draft. Browser reload restoration follows document 04.

## 14. Workspace state and command ownership

Use existing canonical models and state contracts from documents 03–04. The following is a conceptual view model, not a competing persisted schema; adapt names and types to existing contracts.

```ts
type ScenePanelKey = 'scenes' | 'layers' | 'assets' | 'activities' |
  'data' | 'properties' | 'mapping';
type DesignPanelKey = 'layers' | 'properties' | 'colors' | 'artboard' | 'poses';
type TimelineContext = { kind: 'scene' } |
  { kind: 'object'; objectId: string };

type WorkspaceView =
  | { mode: 'scene'; panel: ScenePanelKey; surface: 'canvas' | 'mapping';
      timeline: TimelineContext }
  | { mode: 'design'; panel: DesignPanelKey; surface: 'chooser' | 'artwork' };
```

The view model is derived from the editor session; do not create another persisted copy of the current mode or selected object. Preferences store validated panel widths, collapsed state, viewport/timeline zoom and optional resume metadata. Authored project stores scene objects, tracks, actions and assets. Draft state holds uncommitted artwork. Runtime state holds student inputs, playback, attempts and scores. These boundaries are mandatory.

| Operation | Owner | Authored undo entry? |
|---|---|---|
| Open/close panel | Editor session/preferences | No |
| Resize panel, pan, zoom | Preferences/editor session | No |
| Select object or seek | Editor session/preview controller | No |
| Change object fill | Authored command | Yes |
| Move clip or keyframe | Authored command | Yes |
| Select pose for draft editing | Draft session | No authored entry |
| Apply artwork changes | Authored transaction | Yes |
| Test correct answer | Isolated runtime | No |
| Change executable Mapping connection | Authored command | Yes |

Do not trigger autosave for every panel resize or selection change. Do not persist active pointer gestures, popovers or live runtime state as project content. Handle deleted selection IDs with a valid fallback; never leave a property panel editing a removed entity.

## 15. Shared component architecture

Suggested public components (reuse compatible existing equivalents):

| Component | Responsibility |
|---|---|
| StudioShell | Shared application bar, workspace body, overlays and error boundaries |
| StudioTopBar | Context-dependent identity and global actions |
| WorkspaceModeSwitch | Scene/Design navigation and transition guards |
| WorkspaceLayout | Resizable regions and responsive constraints |
| NavigationRail | Scene management navigation |
| ToolRail | Design drawing tool selection |
| ContextualPanelHost | Single active left panel and header/footer |
| PanelRegistry | Resolve mode-specific panel contents |
| ResizeHandle | Accessible resizing and collapse integration |
| CanvasWorkspace | Viewport shell and contextual toolbar |
| CanvasViewport | Renderer adapter host and view transform |
| CanvasOverlayLayer | Selection, guides, picking and editor-only overlays |
| ContextualToolbar | Tool/selection commands with overflow |
| ViewportControls | Fit, pan, zoom, guides and supported playback |
| TimelineShell | Shared scene/object timeline container |
| InteractionStatesStrip | Contextual feedback states |
| CharacterPoseStrip | Artwork pose context |
| MappingWorkspace | Expanded visual graph surface |
| ArtworkEntryChooser | Create new artwork choices |
| OverlayHost | Anchored menus, popovers and modal focus |
| SaveStatus | Actual persistence status |

Avoid feature components importing one another's internal state or renderer objects. Use shared typed selectors, commands and adapters. Lazy-load heavy vector tools and graph/media modules if necessary without losing session state. Mount only active expensive rendering surfaces; preserve their recoverable state through shared session data, not hidden duplicate canvases.

## 16. Styling implementation pattern

Use document 05 tokens and BEM. This illustrative structure defines layout responsibility, not a request to replace the existing repository blindly.

```scss
.studio-shell {
  display: grid;
  grid-template-rows: var(--studio-topbar-height) minmax(0, 1fr);
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
  background: var(--studio-workspace-bg);

  &__body {
    display: flex;
    min-inline-size: 0;
    min-block-size: 0;
    overflow: hidden;
  }

  &__rail { flex: 0 0 var(--studio-rail-width); }

  &__panel {
    min-inline-size: 0;
    min-block-size: 0;
    display: flex;
    flex-direction: column;
    border-inline-end: 1px solid var(--studio-border);
  }

  &__editing {
    flex: 1 1 auto;
    min-inline-size: 0;
    min-block-size: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  &__viewport {
    flex: 1 1 auto;
    min-inline-size: 0;
    min-block-size: 0;
    position: relative;
    overflow: hidden;
  }

  &__panel-content { flex: 1 1 auto; min-block-size: 0; overflow: auto; }
  &__bottom { flex: 0 0 auto; min-block-size: 0; }
}
```

Token names above are illustrative aliases; map to the actual document 05 implementation rather than adding redundant tokens. Use the approved resizable-panel primitive for runtime dimensions, with isolated layout plumbing instead of arbitrary inline cosmetic styles. If a library requires internal computed geometry styles, encapsulate that adapter and do not use the exception for application theming. Prefer CSS classes, tokenized styles and semantic state modifiers such as `studio-shell--design`, `contextual-panel--collapsed`, `navigation-rail__item--active`. Use measured dimensions via ResizeObserver and clean up subscriptions. Test actual available height with browser chrome and parent layout, not only a fixed screenshot canvas.

## 17. Menus, keyboard and focus management

Use shared Radix/Floating UI primitives as approved in document 01. Anchor menus to their initiating control and constrain them to visible workspace bounds. Keep the right canvas free of permanent overlays; temporary contextual popovers may appear near the selection or trigger. Menus close on appropriate outside interaction or Escape and restore focus. Do not dismiss a consequential dialog without an explicit decision.

Suggested keyboard defaults (verify against existing shortcut registry and OS/browser conflicts): V Selection, A Direct/Node Selection depending on mode, T Text, U Shape, H Hand, Z Zoom; P Pen in Design only. Space may temporarily pan in an active canvas context or toggle playback in a focused timeline context; resolve through focus/tool context rather than attaching conflicting global handlers. Ctrl/Cmd+Z undo; Ctrl/Cmd+Shift+Z redo where supported; Escape cancels the highest-priority transient operation. Provide discoverable shortcuts and alternatives.

Focus priority: active modal → open menu/picker → text input/IME → active canvas gesture → focused workspace command. Never intercept typing, text selection, composition or native accessibility shortcuts for unrelated editor actions. Delete/Backspace acts only on the appropriate selected entity when an editing surface owns focus. Use accessible labels, focus-visible indicators and keyboard alternatives for dragging, resizing, selecting targets and ordering items.

## 18. Preview, error and empty states

Preview must make the learner experience clear without exposing editor overlays or author-only answers. Stop or isolate editor playback when launching preview. Preserve the authored project snapshot and return context. When exiting, dispose runtime audio, timers, subscriptions and temporary resources. Never treat Preview as a third mode or persist student results into the authored document.

| State | Expected workspace response |
|---|---|
| Loading project | Stable shell, contextual loading, no misleading editable fixture |
| Empty project | Create scene/choose template affordance in canvas and Scenes panel |
| Empty scene | Usable blank artboard with Add Asset/Text actions |
| Nothing selected | Scene-level properties or concise selection guidance |
| Missing asset | Visible placeholder with repair action; preserve reference |
| Unsupported action | Explain unsupported capability; no fake successful execution |
| Save failure | Persistent save warning and retry/backup option |
| Render failure | Scoped error boundary and recoverable viewport message |
| Invalid draft | Retain draft, focus relevant error, prevent invalid Apply |
| Mapping validation failure | Identify invalid node/link and available repair |

Use lightweight feedback, not repeated modal interruptions. Important errors remain discoverable after any toast disappears. Do not show mock data after an actual load failure as if it were the user's project.

## 19. Performance and accessibility

- Keep active scene and artwork rendering separate from React layout updates; avoid rerendering every inspector field at playback frame rate.
- Batch viewport resize observations and clean up listeners. Avoid excessive layout work during continuous pointer movement.
- Use stable IDs and memoized selectors for long asset lists, layer trees and timeline rows; virtualize only where needed and preserve keyboard/focus semantics.
- Render expensive waveforms, thumbnails and geometry with cache keys tied to source revisions. Invalidate after successful artwork/asset updates.
- Mount a single active heavy viewport unless a deliberately supported preview requires another isolated instance. Release inactive audio/media resources.
- Provide accessible names for icon-only tools, visible focus, semantic headings, status announcements, sufficient contrast and non-color state cues.
- Support Tamil and other Unicode labels, IME composition, longer localized strings and locale-aware numbers without corrupting canonical values.
- Respect reduced-motion preferences for editor chrome. Lesson animation remains authored content with explicit preview controls.
- Verify browser zoom and keyboard access. Essential spatial editing surfaces may need two-dimensional scrolling; avoid trapping focus or clipping primary controls.
- Do not send student recordings or assets to external services by default. Voice/media capabilities and privacy policies belong to the relevant feature documents.

## 20. Implementation sequence for Codex

1. Audit existing shell, navigation, stores, renderer host, timeline and styling. Identify existing equivalents and conflicts. Preserve working functionality.
2. Read documents 01–05. Map shared tokens, components, selectors and persistence contracts before creating workspace components.
3. Implement or adapt StudioShell and mode switcher with a single active editor session.
4. Build reusable left panel host, navigation rail and resize/collapse behaviour; connect preferences.
5. Integrate existing Scene canvas and toolbars; verify coordinates and selection at different panel dimensions.
6. Integrate existing timeline in the bottom editing column; verify Scene/Object context switching and time synchronization.
7. Integrate contextual activity states and Mapping entry/return without adding a new main mode.
8. Build Design workspace using shared layout primitives, isolated draft and selected/no-selection entry workflows.
9. Connect contextual Properties and visual-first control composition; preserve feature-specific logic in the proper modules.
10. Verify persistence, keyboard access, focus, responsive behaviour, preview and mode transition guards.
11. Capture reference screenshots and record real test results. Do not claim completion from screenshots alone.

Do not implement every advanced vector tool, activity or action while implementing the shell. Existing supported functionality should remain connected; planned unsupported features must have an honest availability state. The feature documents own detailed behaviour and controls.

## 21. Acceptance criteria and integration test matrix

| Test | Expected outcome |
|---|---|
| Open reference project | Correct project title, save state and only Scene/Design switch |
| Switch Scenes → Assets → Properties | Single left panel changes; selection and playhead retained |
| Resize/collapse left panel | Canvas expands/contracts without artwork mutation |
| Select object while browsing assets | Selection updates; no disruptive automatic panel switch |
| Open Edit Motion | Properties activates relevant focused editor and back path |
| Resize timeline | Canvas adjusts; clip timing unchanged |
| Double-click object clip | Object Timeline replaces Scene Timeline in same region |
| Return via breadcrumb | Previous scene timeline context restored |
| Select activity | Activity inspector and contextual states available; same Scene Mode |
| Select feedback state | Authoring simulation only; no permanent score change |
| Open Mapping and return | Same project and selection; canvas layout restored |
| Enter Design with character | Isolated artwork and pose strip; no scene timeline |
| Enter Design with normal object | Isolated artwork; no character pose strip |
| Enter Design with no selection | Character/Object/Background chooser |
| Dirty draft → Scene | Apply/Discard/Continue guard; no silent loss |
| Apply fails | Draft retained and actionable error displayed |
| Apply succeeds | Authored transaction and renderer update; return to originating context |
| Preview and exit | No author-only overlays or leaked runtime audio/timers |
| Reload after resizing | Valid workspace dimensions restored; no project revision change |
| 1024px width / short viewport | Core navigation and editing controls reachable |
| Keyboard-only operation | Panel switching, resize, menus and primary commands accessible |
| Tamil/long project names | No overlapping controls or corrupted input |
| Missing asset / failed save | Honest error state with recovery path |

### Visual review checklist

- [ ] No permanent right inspector in either mode.
- [ ] Exactly two main modes; interactive editing does not add another mode.
- [ ] Left rail, panel, toolbar, canvas and bottom region align to shared spacing tokens.
- [ ] Canvas is the dominant area and remains visually spacious.
- [ ] One active contextual panel; no permanent stacks of unrelated forms.
- [ ] Property sections use compact visual-first controls, with meaningful plus/expand affordances.
- [ ] Timeline tracks and waveforms are legible and use consistent muted category colors.
- [ ] Design Mode uses isolated artwork, advanced tools and character-only poses.
- [ ] Empty, loading, selected, disabled, focus and error states are intentionally styled.
- [ ] No hard-coded reference fixture in real project rendering.
- [ ] No dashboard statistics, excessive cards, decorative gradients or oversized buttons.
- [ ] All available controls function or are explicitly marked unavailable with a reason.

Run typecheck, lint, relevant unit/component tests and Playwright flows. Review screenshots at 2560×1600, 1920×1080, 1440×900 and minimum supported width. Report failures and incomplete functionality. Do not equate design mockup fidelity with successful runtime integration.

## 22. Figma/Stitch reference deliverables

When producing visual design references, use four linked frames sharing one component system:

1. Scene Mode — normal editing with an object selected, left Properties panel and V/I/A timeline.
2. Scene Mode — interactive activity selected, visual roles and contextual Interaction States.
3. Design Mode — character artwork editing, drawing tools, left contextual panel and pose strip.
4. Design Mode — Create New Artwork chooser and blank-artboard continuation.

Use named component variants for active/collapsed panels, inspector sections, rail items, tool states, timeline context and selection. Apply document 05 typography and spacing. Include resize and smaller-desktop examples. These are design references, not implementation proof. No actual editable Figma file is created by this Markdown specification.

## 23. Decision boundaries and handoff

Approved: left-only contextual management layout, large canvas, two primary modes, unified Scene video/interaction workflow, isolated Design artwork editing, visual-first controls, dark visual theme and shared components.

Proposed implementation defaults: exact responsive collapse thresholds, optional panel scroll restoration, overflow ordering, keyboard bindings, Mapping expansion details, and component naming. Validate these against the existing repository and approved design reference. Do not silently introduce a right inspector or a third mode to solve layout constraints. If a conflict requires a material product decision, document it before implementing incompatible behaviour.

This document owns shell geometry, navigation, layout integration and workspace transitions. Document 05 owns design tokens. Documents 07–09 will own detailed Scene UI, Design UI and property control applicability. Feature documents own motion, timeline, activity, data and artwork semantics. Documents 03–04 own canonical state and persistence. Cross-reference those owners rather than repeating or redefining their contracts.

**Definition of done:** a responsive, accessible, visually consistent workspace shell with real connected controls, preserved state, validated mode switching and no duplicate data or runtime architecture. The specification is not a source-code audit and does not certify existing implementation or tests.
