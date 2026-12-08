f# 05 — Dynamic Property Panel Technical Implementation Specification

**Source POC Commit:** `3a8dfbb363d4366397d1d9568d19046a68c1a4ce`  
**Target:** Migration of Canopy Studio POC Dynamic Property Panel functionality into the Production Studio right-side Properties panel container.  
**Scope:** Scene-mode object inspection, dynamic property sections, transform/layout/appearance/typography/fill/stroke/effects/pose/animation controls, two-way canvas synchronization, keyframe integration, and production safety/roadmap. Design mode (`mode === 'design'`) is explicitly **excluded** from production migration.

---

## 1. Architecture & Execution Flow

### 1.1 High-Level System Architecture

The POC separates **persisted project state** (`useProjectStore` in `src/application/projectStore.ts`, backed by Immer patches for undo/redo) from **ephemeral editor session state** (`useEditorStore` in `src/application/editorStore.ts`, holding selection, playhead, transient drag transforms, and link toggles).

```mermaid
flowchart LR
    Canvas["SceneCanvas.tsx<br/>(Pointer Drag / Resize / Rotate / Render)"]
    EditorStore["useEditorStore<br/>(selectedObjectIds, playheadMs,<br/>transientTransforms, scaleLinked, dimLinked,<br/>autoKeyframe, manualPoseInspection)"]
    ProjectStore["useProjectStore<br/>(document, dispatch, undoStack, redoStack)"]
    Evaluator["evaluateSceneVisualState<br/>(src/engines/actions.ts)"]
    PropPanel["PropertiesPanel.tsx<br/>(Router: Action / Activity / Objects / Scene)"]
    Inspector["ObjectInspector.tsx<br/>(Dynamic Property Sections)"]
    Adapters["Keyframe Adapters<br/>(propertyKeyframeAdapter, keyframeAdapter,<br/>effectKeyframeAdapter)"]

    Canvas -- "selectObjects / setTransientTransform" --> EditorStore
    Canvas -- "commitTransformProperties -> dispatch" --> ProjectStore
    EditorStore -- "selectedObjectIds, playheadMs, transientTransforms" --> Inspector
    ProjectStore -- "document" --> PropPanel
    PropPanel -- "objects[]" --> Inspector
    Inspector -- "resolveObjectCapabilities" --> Inspector
    Inspector -- "setTransientTransform (onPreview)" --> EditorStore
    Inspector -- "dispatch / adapters" --> ProjectStore
    ProjectStore --> Evaluator
    EditorStore --> Evaluator
    Evaluator -- "EvaluatedObjectState" --> Canvas
    Evaluator -- "EvaluatedObjectState" --> Inspector
    Inspector --> Adapters
    Adapters -- "addAction / replaceAction / batch" --> ProjectStore
```

### 1.2 Component Hierarchy

```text
PropertiesPanel (src/features/scene/panels/PropertiesPanel.tsx)
├── [if selectedClipId is audio & no object/activity] → AudioProperties
├── [if selectedActionId] → Focused Action Editor (ActionAudition, Motion/Appearance/Character controls, Timing)
├── [if selectedActivityId] → TapClickInspector OR Generic Activity Inspector
├── [if selectedObjectIds.length > 0] → ObjectInspector (src/features/scene/panels/ObjectInspector.tsx)
│   ├── Header (Single: editable name <input> + kind badge | Multi: "{N} objects selected" + "multi" badge)
│   ├── [caps.transform] PropertySection("Transform")
│   │   ├── Position (X %, Y %, KeyframeButton)
│   │   ├── Scale (Scale X %, Scale Y %, KeyframeButton, RatioLockButton)
│   │   └── Rotation (Angle °, KeyframeButton, Reset 0°, Flip H, Flip V)
│   ├── [caps.layout] PropertySection("Layout")
│   │   ├── Dimensions (W px, KeyframeButton, H px, KeyframeButton, RatioLockButton)
│   │   └── PropertyPopover("Size presets": XS 96, S 160, M 240, L 360, XL 520)
│   ├── [caps.appearance] PropertySection("Appearance")
│   │   ├── Header action: initiallyVisible Eye/EyeOff toggle
│   │   ├── Opacity (α %, KeyframeButton)
│   │   └── [caps.cornerRadius] Corner radius (R px, KeyframeButton)
│   ├── [caps.typography] PropertySection("Typography")
│   │   ├── Textarea (for kind === 'text') OR Data binding pill (for kind === 'dataDisplay')
│   │   ├── Font Family <select>, Font Weight <select>, Font Size (px)
│   │   ├── Line Height (LH), Letter Spacing (LS px)
│   │   └── SegmentedControl (align: left/center/right/justify) + Italic/Underline icon toggles
│   ├── [caps.fill] PropertySection("Fill")
│   │   ├── Swatch button → PropertyPopover(ColorPicker), Hex input, Opacity % input
│   │   ├── KeyframeButton ('fill'), Visibility toggle (Eye/EyeOff), Remove (-)
│   │   └── Header '+' button (disabled when fills.length >= 1)
│   ├── [caps.stroke] PropertySection("Stroke")
│   │   ├── Swatch button → PropertyPopover(ColorPicker), Hex input, Opacity % input
│   │   ├── KeyframeButton ('stroke'), Visibility toggle (Eye/EyeOff), Remove (-)
│   │   ├── Weight (px), Cap <select> (butt/round/square)
│   │   └── Header '+' button (disabled when strokes.length >= 1)
│   ├── [caps.effects] PropertySection("Effects")
│   │   ├── Effect rows (Click label → EffectEditorPopover, KeyframeButton, Eye/EyeOff, Remove '-')
│   │   └── Header '+' button → EffectPickerPopover
│   ├── [caps.animations] PropertySection("Animations")
│   │   ├── Applied localActions list (Click → StyleEditorPopover or selectAction, Eye/EyeOff, Remove '-')
│   │   ├── [poseOwnerAsset] Available character animations (Edit, Preview, Apply '+', Duplicate, Delete)
│   │   ├── AnimationPickerPopover & PoseSequenceEditor
│   │   └── StyleEditorPopover
│   ├── [primary.kind === 'button' && !caps.isMulti]
│   │   ├── PropertySection("Button Style Poses") (Reset Style, KeyframeButton, 8-preset grid)
│   │   └── PropertySection("Button") (Label, Fill, Gradient To, Stroke, Stroke W, Text Color, Font Size, Weight, Radius, Shadow, Pad X, Pad Y)
│   └── [caps.pose && isPoseCapableObj && poseOwnerAsset] PropertySection("Pose")
│       ├── Header actions: Upload poses (.svg, image/*), KeyframeButton ('pose')
│       ├── Pose grid (PoseThumbnail + name, click to select/keyframe/inspect)
│       └── Pose context menu (Rename, Align pose…, Move earlier/later, Delete with replacement guard)
└── [default: nothing selected] → Scene Properties (Scene Identity, Backdrop, BackdropPoseSection, Navigation)
```

### 1.3 Key Source Files Analyzed

| Layer | File Path | Role |
| :--- | :--- | :--- |
| **Router** | `src/features/scene/panels/PropertiesPanel.tsx` | Routes between Audio, Action, Activity, ObjectInspector, and Scene Properties. |
| **Inspector** | `src/features/scene/panels/ObjectInspector.tsx` | Renders all 10 dynamic property sections for selected `SceneObject[]`. |
| **Capabilities** | `src/features/scene/panels/objectCapabilities.ts` | Pure schema-driven capability resolver (`resolveObjectCapabilities`). |
| **Keyframe Adapters** | `src/features/scene/panels/propertyKeyframeAdapter.ts` | Transform, cornerRadius, fill, stroke keyframing + global delta adjustment. |
| **Keyframe Adapters** | `src/features/scene/panels/keyframeAdapter.ts` | Opacity and Pose (including Button Style Pose) keyframing. |
| **Keyframe Adapters** | `src/features/scene/panels/effectKeyframeAdapter.ts` | Single-channel snapshot keyframing for `effect:<effectId>`. |
| **Canvas Sync** | `src/features/scene/SceneCanvas.tsx` | Pointer drag, resize/scale handles, rotation handle, inline text editing, SVG rendering. |
| **Object Renderer** | `src/components/render/SceneObjectContent.tsx` | Renders character, artwork, image, shape, text, button, dataDisplay. |
| **Effect Renderer** | `src/components/render/EffectRenderer.tsx` | SVG `<filter>` defs, `BackgroundBlurBackdrop`, `compute3dSvgMatrix`. |
| **Domain Models** | `src/domain/models.ts` | `ProjectDocument`, `SceneObject`, `Transform`, `Appearance`, `Action`, `Keyframe`, `VisualEffect`. |
| **Button Presets** | `src/domain/buttonStyles.ts` | 8 `BUTTON_STYLE_PRESETS` and `resolveButtonVisualStyle`. |
| **Stores** | `src/application/editorStore.ts`, `src/application/projectStore.ts` | Session state (`useEditorStore`) and Immer command/undo store (`useProjectStore`). |
| **Evaluators** | `src/engines/actions.ts`, `src/engines/effectRegistry.ts` | `evaluateSceneVisualState`, `effectChannelValue`, `EFFECT_CATALOG`. |
| **UI Controls** | `src/components/ui/*` | `NumericScrubInput`, `KeyframeButton`, `RatioLockButton`, `PropertySection`, `PropertyPopover`, `ColorPicker`, `SegmentedControl`, `Toggle`, `SliderValue`. |

---

## 2. Dynamic Property Panel Architecture

### 2.1 Capability Resolution (`src/features/scene/panels/objectCapabilities.ts`)

Section visibility is **not** driven by hardcoded type switch statements in JSX; it is computed by `resolveObjectCapabilities(objects, doc)`:

```ts
export interface ObjectCapabilities {
  isMulti: boolean;
  transform: boolean;
  layout: boolean;
  appearance: boolean;
  cornerRadius: boolean;
  typography: boolean;
  fill: boolean;
  stroke: boolean;
  vector: boolean;
  effects: boolean;
  animations: boolean;
  pose: boolean;
}
```

Key rules inside `resolveObjectCapabilities`:
- `isMulti`: `objects.length > 1`
- `transform`, `layout`, `appearance`: `true` for any non-empty selection.
- `cornerRadius`: `objects.every((o) => o.kind === 'shape' && o.geometry.kind === 'rectangle')`
- `typography`: `objects.every((o) => o.kind === 'text' || o.kind === 'dataDisplay')`
- `fill`: `objects.every((o) => o.kind === 'shape' || o.kind === 'text' || o.kind === 'dataDisplay')`
- `stroke`: `objects.every((o) => o.kind === 'shape')`
- `vector`: Always `false` in Scene mode (`// Vector node editing is only active in Design mode's node context`).
- `effects`: `objects.every((o) => o.kind !== 'video')`
- `animations`: `!isMulti`
- `pose`: `Boolean(!isMulti && isPoseCapable)` where `isPoseCapable` is true if `ownerAsset.kind` is `'character' | 'artwork' | 'image'` OR `single.kind === 'button'`.

Note: `ObjectInspector.tsx` additionally gates `Button Style Poses` and `Button` sections with `primary.kind === 'button' && !caps.isMulti`, and gates the `Pose` section with `caps.pose && isPoseCapableObj && poseOwnerAsset` (which is `'character' | 'artwork' | 'image'`, separating button style poses into their own section).

### 2.2 Property Visibility Matrix

| Section / Control | `character` | `artwork` (SVG) | `image` | `text` | `dataDisplay` | `shape` (rect) | `shape` (other) | `button` | `group` | `video` | Multi-Select | Nothing Selected |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Scene Properties** | — | — | — | — | — | — | — | — | — | — | — | **Yes** |
| **Object Header** | Name + `character` | Name + `artwork` | Name + `image` | Name + `text` | Name + `dataDisplay` | Name + `shape` | Name + `shape` | Name + `button` | Name + `group` | Name + `video` | `{N} objects selected` + `multi` | — |
| **Transform** | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes (keyframes disabled) | — |
| **Layout (W/H)** | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes (keyframes disabled) | — |
| **Appearance (Vis + Opacity)** | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes (keyframe disabled) | — |
| **Corner Radius** | — | — | — | — | — | **Yes** | — | — | — | — | Only if all are `rect` | — |
| **Typography** | — | — | — | **Yes** (textarea) | **Yes** (binding pill) | — | — | — | — | — | Hidden (`!caps.isMulti` check in `textObj`) | — |
| **Fill** | — | — | — | **Yes** | **Yes** | **Yes** | **Yes** | — | — | — | Hidden (`!caps.isMulti` check in `paintObj`) | — |
| **Stroke** | — | — | — | — | — | **Yes** | **Yes** | — | — | — | Hidden (`!caps.isMulti` check in `strokeObj`) | — |
| **Vector** | — | — | — | — | — | — | — | — | — | — | — | — |
| **Effects** | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | — | Disabled message | — |
| **Animations** | Yes (+Char Anims) | Yes (+Char Anims if asset has poses) | Yes (+Char Anims if asset has poses) | Yes | Yes | Yes | Yes | Yes | Yes | Yes | — | — |
| **Button Style Poses & Button** | — | — | — | — | — | — | — | **Yes** | — | — | — | — |
| **Pose** | **Yes** | **Yes** | **Yes** | — | — | — | — | — | — | — | — | — |

**Important Observation on Multi-Selection:**
In `ObjectCapabilities`, `typography`, `fill`, and `stroke` can return `true` if all selected objects match, **but** `ObjectInspector.tsx` lines 374, 392, 400 define `textObj`, `paintObj`, and `strokeObj` with `!caps.isMulti`, so those sections are **hidden on multi-selection**. Only `Transform`, `Layout`, `Appearance` (and `Corner radius` if all are rectangles) are editable in multi-selection.

### 2.3 Empty Selection & Background Behaviour

When `selectedObjectIds.length === 0` (and no `selectedActionId`, `selectedActivityId`, or audio `selectedClipId` is active), `PropertiesPanel.tsx` renders **Scene Properties**:
- **Scene Identity**: `<input>` bound to `scene.name`, dispatching `renameScene`.
- **Backdrop**:
  - If `scene.background.kind === 'solid'`: `ColorPicker` dispatching `setSceneBackground`.
  - If `scene.background.kind === 'asset'`: Displays `"Artwork Backdrop"` with a `"Reset to Solid"` button (`#F8FAFC`), plus `<BackdropPoseSection doc={doc} scene={scene} />` for selecting/animating backdrop poses.
- **Navigation**: `Next Scene` `<select>` dispatching `updateScene`.

---

## 3. Property Panel Header

Implemented in `ObjectInspector.tsx` (lines 519–555):
- **Single Selection (`!caps.isMulti`)**:
  - Renders an uncontrolled `<input key={primary.id + primary.name} defaultValue={primary.name} maxLength={120} />`.
  - **Rename synchronization**: Using `key={primary.id + primary.name}` forces React to remount the input when switching objects or when an undo/redo changes `primary.name`.
  - **Commit**: `onBlur` trims whitespace; if non-empty and changed, dispatches `{ type: 'updateSceneObject', objectId: primary.id, patch: { name } }`. Empty/unchanged reverts `e.target.value = primary.name`.
  - **Keyboard**: `Enter` (when not IME composing) blurs to commit; `Escape` restores `primary.name` and blurs.
  - **Type Badge**: `<span className="property-panel__type-badge">{primary.kind}</span>` displays the raw `SceneObject['kind']`.
- **Multi-Selection (`caps.isMulti`)**:
  - Renders `{objects.length} objects selected` and badge `multi`. Rename is disabled.

---

## 4. Transform Properties

### 4.1 Coordinate System & Live Value Resolution

- **Canvas Coordinate System**: Scene pixel space (`doc.settings.canvas.width` × `doc.settings.canvas.height`, default `1920 × 1080` or `1280 × 720`). `position` (`{ x, y }`) represents the **top-left corner** of the object's unrotated bounding box. Rotation and scale are applied around the box center `(cx, cy) = (x + width / 2, y + height / 2)`.
- **Live Value Resolution**:
  ```ts
  const evaluatedSingle = !caps.isMulti
    ? evaluateSceneVisualState(doc, sceneId, playheadMs)[primary.id]
    : undefined;
  const liveTransform = !caps.isMulti
    ? (transientTransforms[primary.id] ?? evaluatedSingle?.transform ?? primary.transform)
    : undefined;
  ```
  During canvas drag/resize/rotate or label-scrubbing (`onPreview`), `transientTransforms[primary.id]` takes precedence, giving 60fps live readouts without polluting `useProjectStore` undo history.

### 4.2 Position (X %, Y %)

- **Display**: Percentage of canvas dimensions, rounded to 1 decimal place:
  - `xPct = roundTo((liveTransform.position.x / canvasW) * 100)`
  - `yPct = roundTo((liveTransform.position.y / canvasH) * 100)`
  - Multi-selection uses `commonNumber(objects, ...)` which returns `'mixed'` (`—`) if values differ by `> 0.001`.
- **Input Control**: `NumericScrubInput` (`step={0.5}`, `unit="%"`, no `min`/`max`).
- **Conversion on Preview/Commit**: `nextX = Math.round((pct / 100) * canvasW)`, `nextY = Math.round((pct / 100) * canvasH)`.
- **Commit Logic**:
  - Single selection: Calls `commitTransformProperties(..., changedProps: { position: true }, playheadMs, autoKeyframe, dispatch, 'Move X' | 'Move Y')`.
  - Multi-selection: Calls `commitTransforms` (sets absolute X or Y on all selected objects; no keyframing).
- **Position Keyframe**: `KeyframeButton` for `'position'` stores `JSON.stringify(curPos)` (`{ x, y }` in **scene pixels**, not percentage) in `channelTracks` under `property: 'position'`.

### 4.3 Scale (Scale X %, Scale Y %)

- **Display**: Percentage of `transform.scale` (defaults to `{ x: 1, y: 1 }`), `scaleXPct = roundTo((liveTransform.scale?.x ?? 1) * 100)`.
- **Input Control**: `NumericScrubInput` (`min={1}`, `max={1000}`, `unit="%"`, `step={1}`).
- **Linked Proportional Scaling**: Controlled by `scaleLinked` in `useEditorStore` (default `true`), toggled by `RatioLockButton`.
  ```ts
  const nextRatio = Math.max(0.01, pct / 100);
  if (scaleLinked) {
    const prev = axis === 'x' ? curX : curY;
    const factor = prev > 0 ? nextRatio / prev : 1;
    return {
      x: axis === 'x' ? nextRatio : roundTo(Math.max(0.01, curX * factor), 3),
      y: axis === 'y' ? nextRatio : roundTo(Math.max(0.01, curY * factor), 3),
    };
  }
  ```
- **Scale Keyframe**: `KeyframeButton` for `'scale'` stores `JSON.stringify(curScale)` (`{ x, y }` multiplier, e.g. `{"x":1.5,"y":1.5}`).

### 4.4 Rotation & Flip

- **Rotation Input**: `NumericScrubInput` (`label="∠"`, `unit="°"`, unbounded).
  - Single selection commits via `commitTransformProperties(..., changedProps: { rotation: true })`.
  - Note: Angles are **not** normalized to `[0, 360)` so multi-turn keyframe animations (e.g., `0°` → `720°`) interpolate smoothly.
- **Rotation Keyframe**: `KeyframeButton` for `'rotation'` stores numeric `rotationDeg`.
- **Reset Rotation**: Icon button (`RotateCcw`) calls `commitTransforms((o) => ({ ...o.transform, rotationDeg: 0 }), 'Reset rotation')`.
- **Horizontal / Vertical Flip**: Icon buttons (`FlipHorizontal2`, `FlipVertical2`) toggle `transform.flipX` / `transform.flipY` via `commitTransforms`.
  - **Known Limitation**: Reset Rotation, Flip H, and Flip V call `commitTransforms` directly, bypassing `commitTransformProperties` (so they modify base `obj.transform` and do not auto-keyframe or adjust existing rotation keyframes).

---

## 5. Layout Properties

- **Dimensions (W px, H px)**:
  - Pixel-based `transform.size.width` and `transform.size.height`, rounded to 1 decimal place for display.
  - `NumericScrubInput` with `min={16}`, `unit="px"`. Input commits clamp `Math.max(16, px)`.
  - **Aspect Ratio Lock**: Controlled by `dimLinked` in `useEditorStore` (default `false`), toggled by `RatioLockButton`. When locked, changing one axis scales the other proportionally and rounds to integer (`Math.max(16, Math.round(clamped * ratio))`).
- **Width / Height Keyframes**: Independent `KeyframeButton` controls for `'width'` and `'height'` (storing numeric pixel values).
- **Size Presets Popover**: `MoreHorizontal` button opens `PropertyPopover` with 5 square presets: `XS · 96 × 96`, `S · 160 × 160`, `M · 240 × 240`, `L · 360 × 360`, `XL · 520 × 520`.
- **Separation of Scale vs. Dimensions**:
  - `transform.size` (`width`, `height`) defines the unscaled local coordinate box.
  - `transform.scale` (`x`, `y`) is applied as an SVG `scale(sx sy)` around `(cx, cy)`.
  - On canvas handle drag (`SceneCanvas.tsx` lines 536–555), corner handles default to `scale` mode (unless `width`/`height` keyframes already exist without `scale` keyframes, or `Alt` is held), while edge handles default to `size` mode (unless `scale` keyframes exist without `width`/`height` keyframes). This prevents conflicting updates between `size` and `scale`.

---

## 6. Appearance Properties

- **Visibility (`initiallyVisible`)**:
  - Header action button (`Eye` / `EyeOff`) toggles `obj.initiallyVisible` via `updateSceneObject`.
  - During editing (`SceneCanvas.tsx` line 819) and playback, `evaluateSceneVisualState` computes `visible: obj.initiallyVisible && inClipLifetime` (modified by `show`/`hide` actions). Note: `obj.editorHidden` is separate and controlled in the Layers panel.
- **Opacity**:
  - Displayed as `0–100%` (`Math.round(opacityCtx.evaluatedOpacity * 100)`).
  - `NumericScrubInput` (`min={0}`, `max={100}`, `unit="%"`).
  - `commitOpacityValue` (`src/features/scene/panels/keyframeAdapter.ts`) updates the active `changeOpacity` action's `opacity` keyframe if at playhead, auto-keys if `autoKeyframe` is on, or dispatches `updateSceneObject` `{ opacity }`.
- **Corner Radius** (visible only when `caps.cornerRadius` is true, i.e., `shape` with `geometry.kind === 'rectangle'`):
  - `NumericScrubInput` (`min={0}`, `unit="px"`).
  - Commits via `commitPropertyValue(..., 'cornerRadius', ...)` updating `geometry.radius` or `'cornerRadius'` keyframe.

---

## 7. Typography Properties

Visible when `caps.typography && textObj` (`kind === 'text' | 'dataDisplay'`, single selection):
- **Text Content**:
  - For `text`: `<textarea rows={2}>` showing `inlineTextDraft?.targetId === primary.id ? inlineTextDraft.text : textObj.text`, dispatching `updateSceneObject` `{ text }`.
  - For `dataDisplay`: Read-only binding pill showing bound variable name or `format.kind`.
- **Font Family**: `<select>` with `['Inter', 'system-ui', 'Georgia', 'ui-monospace']` (plus current `fontFamily` if custom).
- **Font Weight**: `<select>` with `400 (Regular)`, `500 (Medium)`, `600 (Semibold)`, `700 (Bold)`.
- **Font Size**: `NumericScrubInput` (`min={8}`, `max={240}`, `unit="px"`).
- **Line Height**: `NumericScrubInput` (`min={0.6}`, `max={4}`, `step={0.05}`).
- **Letter Spacing**: `NumericScrubInput` (`min={-10}`, `max={40}`, `step={0.5}`, `unit="px"`).
- **Alignment**: `SegmentedControl` (`left`, `center`, `right`, `justify`).
- **Italic & Underline**: Toggle icon buttons updating `style.italic` and `style.underline`.
- **Direct Canvas Text Editing**: Double-clicking a `text` (or `button`) object on `SceneCanvas.tsx` mounts `<InlineCanvasTextEditor />` (`src/components/render/InlineCanvasTextEditor.tsx`). `onDraftChange` updates `useEditorStore.inlineTextDraft`, keeping the Typography textarea live-synced while typing.

---

## 8. Fill & Stroke Properties

### 8.1 Fill (`caps.fill && paintObj`, `shape | text | dataDisplay`)
- **Single-Fill Limit**: Header `+` button is disabled when `fills.length >= 1` (`"Renderer supports a single fill per object"`). Default new fill: `{ id: 'f1', paint: { kind: 'solid', color: '#8B7CF6', opacity: 1 }, enabled: true }`.
- **Controls**: Swatch button (opens `PropertyPopover` with `ColorPicker`), Hex input (`/^#[0-9A-F]{6}$/`), Opacity % input (`0–100`), `KeyframeButton` (`'fill'`), Visibility toggle (`enabled`), Remove `-` button.
- **Gradient Support**: `Paint` union in `models.ts` includes `linearGradient` / `radialGradient`, **but Scene-mode `ObjectInspector` and `SceneObjectContent` only support `solid` fills** (gradients are Design-mode only).
- **Known Rendering Bug**: `SceneObjectContent.tsx` (lines 112–116, 178–182) reads `firstFill.paint.color` and `firstFill.enabled`, **but never passes `fillOpacity` to SVG `<rect>`, `<ellipse>`, `<polygon>`, or `<text>`**. Editing Fill Opacity updates the data model, but does not visually change opacity on the Scene canvas.

### 8.2 Stroke (`caps.stroke && strokeObj`, `shape` only)
- **Single-Stroke Limit**: Header `+` button is disabled when `strokes.length >= 1`. Default new stroke: `{ id: 's1', paint: { kind: 'solid', color: '#1E293B', opacity: 1 }, width: 2, cap: 'round', join: 'round', enabled: true }`.
- **Controls**: Swatch + `ColorPicker` popover, Hex input, Opacity % input, `KeyframeButton` (`'stroke'`), Visibility toggle, Remove `-` button, Weight (`NumericScrubInput`, `0–64 px`), Cap `<select>` (`butt`, `round`, `square`).
- **Known Rendering Bug**: `SceneObjectContent.tsx` (lines 117–125) reads `firstStroke.paint.color`, `firstStroke.enabled`, and `firstStroke.width`, **but never passes `strokeOpacity` or `strokeLinecap` to SVG shape elements**.

---

## 9. Vector Properties (Design Mode Boundary)

- In Scene mode, `resolveObjectCapabilities` hardcodes `vector: false`.
- Vector path/node editing (`PathHandles.tsx`, `PenSurface.tsx`, `FillEditor.tsx`) belongs exclusively to `DesignWorkspace.tsx` (`mode === 'design'`).
- **Migration Rule**: Do **not** migrate Design mode or vector node editing into the production right-side Properties panel.

---

## 10. Effects Properties

Supported on all `SceneObject` kinds **except `'video'`** (`caps.effects`).

### 10.1 Implemented Effects (`src/engines/effectRegistry.ts`)

`EFFECT_CATALOG` exposes 7 effects (legacy `shadow`, `blur`, `glow`, `outline` are in `VisualEffect` type but not in `EFFECT_CATALOG` picker):

| Kind | Label | Default Params | Rendering (`EffectRenderer.tsx`) |
| :--- | :--- | :--- | :--- |
| `innerShadow` | Inner shadow | `offset:{0,4}, blur:4, spread:0, color:{0,0,0,0.25}` | SVG `<feOffset>` + `<feGaussianBlur>` + `<feComposite operator="out">` + `<feFlood>` + `<feMerge>` |
| `dropShadow` | Drop shadow | Same + `showBehindTransparentAreas: false` | SVG `<feMorphology>` (if spread!=0) + `<feOffset>` + `<feGaussianBlur>` + `<feFlood>` + `<feComposite>` |
| `layerBlur` | Layer blur | `mode:'uniform', radius:4, start:0, end:4` | SVG `<feGaussianBlur stdDeviation={r/2}>` |
| `backgroundBlur` | Background blur | `mode:'uniform', radius:4, start:0, end:4` | `<foreignObject>` with CSS `backdrop-filter: blur(--cs-bg-blur)` |
| `noise` | Noise | `mode:'mono', size:{0.5,0.5}, density:1, opacity:0.25, seed:104729` | SVG `<feTurbulence type="fractalNoise">` + `<feColorMatrix>` + `<feComposite operator="in">` |
| `texture` | Texture | `size:{0.5,0.5}, radius:4, clipToShape:false, seed:104729` | SVG `<feTurbulence type="turbulence">` + `<feDisplacementMap>` |
| `transform3d` | 3D transform | `rotationX:0, rotationY:0, rotationZ:0, depth:0, origin:{0.5,0.5}` | 2.5D affine SVG `matrix(a b c d e f)` via `compute3dSvgMatrix` (singleton per object) |

### 10.2 Effect Management & Single Common Keyframe

- **Add/Remove/Toggle**: `+` opens `EffectPickerPopover`; `transform3d` is enforced as a singleton (selecting it again opens the existing instance's editor). Eye/EyeOff toggles `eff.enabled`. `-` dispatches `removeObjectEffect`, which also cleans up any `effect:<effectId>` channel tracks.
- **Single Common Keyframe**: Instead of per-parameter keyframe diamonds, each effect row has **one** `KeyframeButton` wired to `effectKeyframeAdapter.ts`.
  - Channel property name: `` `effect:${effect.id}` `` stored in an action named `'Effect: Keyframes'`.
  - Keyframe value: `JSON.stringify(effect.params)` (a full-parameter snapshot).
  - Interpolation (`effectChannelValue` in `src/engines/actions.ts` lines 260–320): Recursively lerps numeric fields (including nested `offset.x`, `color.r/g/b/a`) and holds discrete fields (`mode`, `showBehindTransparentAreas`, `clipToShape`, `seed`).

---

## 11. Animation Properties

Visible when `!caps.isMulti` (`caps.animations`):
- **Applied Animations (`localActions`)**: Lists all `getObjectLocalActions(doc, sceneId, primary.id)` excluding auto-generated `changePose` actions with `pose` channel tracks.
  - Shows icon, `action.name`, and duration `(duration / 1000).toFixed(2)s` derived from `action.schedule.timing.range`. **Timeline is the source of truth for timing**; clicking an action opens `openObjectTimeline(primary.id)` and either `StyleEditorPopover` (for `category === 'style'`) or `selectAction(action.id)`.
  - Eye/EyeOff toggles `action.enabled`; `-` dispatches `deleteAction`.
- **Add Animation (`+`)**: Opens `AnimationPickerPopover` with preset categories (`basic`, `enter`, `cycle`, `exit`, `text-enter`, `text-exit`) and character animations. Selecting a preset creates a `category: 'style'` action starting at `localPlayhead` with `preset.defaultDurationMs`.
- **Available Character Animations** (when `poseOwnerAsset` exists):
  - Lists `charAnims` with frame count (`{N}f`).
  - Actions: Click name to edit in `PoseSequenceEditor`, Play/Stop live canvas preview (`requestAnimationFrame` + `setHoverPreview`), Apply (`assignAnimation`), Duplicate (`duplicateAnimation`), Delete (`deleteAnimation`, guarded if used on timeline).

---

## 12. Character Pose & Asset-Specific Properties

### 12.1 Character / Artwork / Image Poses (`caps.pose && isPoseCapableObj && poseOwnerAsset`)
- **Pose Grid**: Displays `getAssetPoses(doc, poseOwnerAsset)` with `<PoseThumbnail />`.
- **Three Pose Concepts**:
  1. **Static Pose (`obj.poseOverrideId`)**: Selected when no pose keyframe track is active and `autoKeyframe` is off. Persisted directly on `SceneObject`.
  2. **Pose Keyframe (`channelTracks` `property: 'pose'`)**: Discrete `Hold/Step` keyframes (`easingToNext: 'hold'`) stored in a `changePose` action. Evaluated at `playheadMs` via `discreteChannelValue`.
  3. **Pose-Based Animation (`CharacterAnimation`)**: A weighted sequence of `PoseId[]` played at `slow` (4 fps), `normal` (8 fps), or `fast` (12 fps) via `playAnimation` action.
- **Manual Pose Inspection**: Clicking a pose card while an active `playAnimation` clip covers `playheadMs` (with `autoKeyframe` off and no pose keyframe at playhead) sets `useEditorStore.manualPoseInspection` to preview the pose without mutating the project.
- **Upload & Management**: Supports `.svg` and `image/*` multi-file upload (`uploadPoseFilesToAsset`), inline rename (`updatePose`), pose alignment popover (`offset.x/y` `-80..80px`, `scale` `0.5..1.5`), reorder (`reorderPoses`), and delete with replacement guard (`deletePose`).

### 12.2 Button Properties (`primary.kind === 'button' && !caps.isMulti`)
- **Button Style Poses**: 8 presets (`kids-rounded`, `pill`, `soft`, `outline`, `solid`, `playful`, `gradient`, `minimal`) with `Reset Style` button and `KeyframeButton` (keyframes `overrideButtonStyleId` on the `'pose'` channel!).
- **Button Section**: Label `<input>`, Fill `ColorPicker`, Gradient To `ColorPicker` (if `btnStyle.gradientTo`), Stroke `ColorPicker`, Stroke W (`0–20`), Text Color `ColorPicker`, Font Size (`8–140`), Weight `<select>`, Radius (`0–999`), Shadow `SegmentedControl` (`On`/`Off`), Pad X (`0–120`), Pad Y (`0–120`).

---

## 13. Property Control Component Library

| POC Component | File | Key Props & Behavior | Production Design System Mapping |
| :--- | :--- | :--- | :--- |
| `NumericScrubInput` | `src/components/ui/NumericScrubInput.tsx` | `label, icon?, value (number\|'mixed'), min?, max?, step?, unit?, onPreview?, onChange, onCommit?`. Supports label pointer-capture horizontal scrub, `ArrowUp`/`ArrowDown` (`Shift` ×10), `Enter` commit, `Escape` revert. | Wrap production numeric input with a pointer-capture drag label and `onPreview` callback. |
| `KeyframeButton` | `src/components/ui/KeyframeButton.tsx` | `state: 'hollow'\|'track'\|'active'\|'mixed'\|'unavailable'`, `label`, `tooltip?`, `onClick?`. Disabled when `'unavailable'`. | Production diamond icon button; keep `'unavailable'` / disabled until timeline & keyframe engines are integrated. |
| `RatioLockButton` | `src/components/ui/RatioLockButton.tsx` | `locked: boolean, label?, onToggle`. Renders `Link2` / `Unlink2`. | Production icon toggle button. |
| `PropertySection` | `src/components/ui/PropertySection.tsx` | `title, defaultOpen=true, onAdd?, addDisabled?, headerActions?, badge?, children`. Collapsible accordion section. | Production accordion/collapsible section inside right-side Properties panel. |
| `PropertyPopover` | `src/components/ui/PropertyPopover.tsx` | `open, anchorEl, title, onClose, width=252`. Portal positioned beside anchor, viewport-clamped, closes on `Escape` / outside pointerdown. | Production popover/floating dialog component. |
| `ColorPicker` | `src/components/ui/ColorPicker.tsx` | `label, value, onChange, documentColors?`. Swatch button + hex input + native `<input type="color">` + 10-swatch palette popover. | Production color picker. |
| `SegmentedControl` | `src/components/ui/SegmentedControl.tsx` | `value, options: {value, label, icon?}[], onChange, ariaLabel`. `role="radiogroup"`. | Production segmented control / button group. |
| `Toggle` | `src/components/ui/Toggle.tsx` | `label, checked, onChange, disabled?`. `role="switch"`. | Production switch/toggle. |
| `SliderValue` | `src/components/ui/SliderValue.tsx` | `label, value, min, max, step, unit, onChange`. Combines `NumericScrubInput` + `<input type="range">`. | Production slider + numeric readout. |

---

## 14. Canvas & Properties Synchronization

### 14.1 Two-Way Sync Flow & Anti-Loop Guarantees

1. **Single Source of Truth**:
   - Persisted state lives **only** in `useProjectStore.document`.
   - Live interactive previews (canvas drag/resize/rotate, `NumericScrubInput.onPreview`, inline text typing) live **only** in `useEditorStore` (`transientTransforms`, `inlineTextDraft`).
2. **Preventing Infinite Loops & Stale Values**:
   - `NumericScrubInput` maintains local `draft` string synced via `useEffect(..., [value])`, and only calls `onChange` when `clamped !== value` on commit.
   - `ObjectInspector` header `<input>` uses `key={primary.id + primary.name}` and `defaultValue` rather than controlled `value` on every keystroke, committing only on `onBlur` / `Enter`.
   - Pointer operations on `SceneCanvas` attach `window` listeners (`pointermove`, `pointerup`, `keydown`), write to `transientTransforms` during move, and call `commitTransformProperties` + `clearTransientTransforms()` once on `pointerup` (or cancel cleanly on `Escape` with zero undo entries).
3. **Undo/Redo**: Every committed property change dispatches an `EditorCommand` to `useProjectStore.dispatch`, generating Immer `forward` and `inverse` patches (`MAX_HISTORY_ENTRIES = 100`).

---

## 15. Property Keyframe Integration & Production Boundary

### 15.1 Keyframe Mechanics in the POC

- **Supported Properties**:
  - `propertyKeyframeAdapter.ts`: `'position'`, `'scale'`, `'rotation'`, `'width'`, `'height'`, `'cornerRadius'`, `'fill'`, `'stroke'` (stored in `Action` named `'Property: Keyframes'`).
  - `keyframeAdapter.ts`: `'opacity'` (stored in `changeOpacity` action), `'pose'` (stored in `changePose` action).
  - `effectKeyframeAdapter.ts`: `` `effect:${effectId}` `` (stored in `'Effect: Keyframes'` action).
- **Playhead & Bounds**: `localTimeMs = Math.max(0, Math.round(playheadMs - clipStart))`. If `playheadMs` is outside `[clip.range.startMs, clip.range.endMs]` (unless `clip.indefinite`), `state` is `'unavailable'`.
- **Auto-Keyframe vs. Manual Keyframe**:
  - When `autoKeyframe` is `true` (and in clip bounds, unlocked): editing a property automatically inserts a keyframe at `t = 0` with `preEditBaseValue` (if no keys existed and `localTimeMs > 0`) and a keyframe at `localTimeMs` with `nextValue`.
  - When `autoKeyframe` is `false`:
    - If a keyframe already exists at `localTimeMs` (`±1ms` tolerance), editing updates that keyframe in place.
    - For transforms (`commitTransformProperties`), if no keyframe is at `localTimeMs`, it applies the delta/ratio to `obj.transform` **and** shifts all existing keyframes on that channel globally so authored animations move/scale/rotate with the object.

### 15.2 Production Integration Boundary

| Category | Features | Behaviour Before Timeline Migration |
| :--- | :--- | :--- |
| **Works Immediately (No Timeline Needed)** | Object Header rename, Position/Scale/Rotation/Flip, Layout W/H + aspect lock + presets, Visibility (`initiallyVisible`), Base Opacity, Corner Radius, Typography, Fill, Stroke, Effects (Add/Edit/Toggle/Remove/3D), Static Pose selection, Button Style Poses & Button styling, Multi-selection Transform/Layout/Appearance. | All base properties read from and write to the production object model directly. |
| **Requires Timeline Engine** | Clip bounds check (`inClipBounds`), `playheadMs` reading, `openObjectTimeline`, Action timing display (`0.00s`), `PoseSequenceEditor` timeline assignment. | Hide or disable `KeyframeButton` (`state="unavailable"`), disable `autoKeyframe`. |
| **Requires Keyframe Engine** | `propertyKeyframeAdapter`, `keyframeAdapter`, `effectKeyframeAdapter`, `evaluateSceneVisualState` keyframe interpolation. | Do not render fake keyframe diamonds; keep keyframe buttons disabled/hidden behind a `supportsKeyframes` capability flag. |
| **Requires Playback / Animation Engine** | `Animations` section (`StyleEditorPopover`, `AnimationPickerPopover`, `assignAnimation`, live pose-sequence preview). | Gate behind `supportsAnimations` feature flag until the production animation engine is ready. |

---

## 16. Data Models & TypeScript Interfaces

Key interfaces from `src/domain/models.ts`:

```ts
export interface Transform {
  position: Point;      // Top-left in scene px
  size: Size;           // Unscaled width/height in px (min 16)
  scale?: Point;        // Multiplier (default { x: 1, y: 1 })
  rotationDeg: number;  // Unnormalized degrees around box center
  flipX: boolean;
  flipY: boolean;
  anchor: Point;        // Normalized anchor (e.g. { x: 0.5, y: 0.5 })
}

export interface ObjectBase {
  id: ObjectId;
  sceneId: SceneId;
  name: string;
  transform: Transform;
  opacity: number; // 0..1
  appearanceOverride?: Partial<Omit<Appearance, 'opacity'>>;
  editorLocked: boolean;
  editorHidden: boolean;
  initiallyVisible: boolean;
}

export type SceneObject = ObjectBase & (
  | { kind: 'character'; assetId: AssetId; poseOverrideId?: PoseId }
  | { kind: 'artwork'; assetId: AssetId; poseOverrideId?: PoseId }
  | { kind: 'image'; assetId: AssetId; crop?: CropRect; fit: 'fit' | 'fill' | 'stretch'; poseOverrideId?: PoseId }
  | { kind: 'video'; assetId: AssetId; sourceRange: TimeRange; playbackRate: number; muted: boolean }
  | { kind: 'shape'; geometry: Geometry; appearance: Omit<Appearance, 'opacity'> }
  | { kind: 'text'; text: string; style: TextStyle; appearance: Omit<Appearance, 'opacity'> }
  | { kind: 'button'; button: ButtonConfig; appearance: Omit<Appearance, 'opacity'> }
  | { kind: 'group'; childIds: ObjectId[] }
  | { kind: 'dataDisplay'; binding: ValueRef; format: DisplayFormat; style: TextStyle; appearance: Omit<Appearance, 'opacity'> }
);
```

---

## 17. Production Integration Strategy & Safety Rules

### 17.1 Production Safety Rules (Mandatory)
- **Preserve Production Layout**: Implement inside the **existing right-side Properties panel container** (not POC left-side panel). Keep production header, left nav, scene list, canvas, canvas toolbar, empty timeline, and Scene/Workflow/Lesson Mapping nav.
- **Preserve Production Data & APIs**: Do not replace production state with POC `localStorage`/IndexedDB, do not create a second conflicting object store, and preserve existing object IDs, scene/lesson records, behavior records, auth, review/publishing workflows, learner playback, and Save/Discard flows.
- **Adapter Pattern**: Map between production object schemas and the inspector's capability/property model via a non-destructive adapter layer. Identify any required backend/database schema additions for separate review before modifying DB schemas.
- **Tech Stack**: Preserve React and TypeScript; do not introduce Angular or Design mode.

### 17.2 Staged Roadmap for Claude Code

1. **Analyse Production Container & Selection**: Inspect the existing right-side Properties panel container, width/scroll constraints, and how selected object IDs are stored.
2. **Analyse Production Data Models & Build Adapter**: Map production object types/fields (`x, y, width, height, scaleX, scaleY, rotation, opacity, ...`) to a non-destructive property adapter.
3. **Implement Reusable Controls**: Port `NumericScrubInput`, `PropertySection`, `RatioLockButton`, `ColorPicker`, `SegmentedControl`, `Toggle` using production design system tokens.
4. **Implement Dynamic Section Visibility**: Port `resolveObjectCapabilities` adapted to production object types.
5. **Implement Transform, Layout, Appearance**: Wire X/Y %, Scale X/Y % + link, Rotation + Reset + Flip, W/H px + aspect lock + presets, Visibility, Opacity, Corner Radius.
6. **Implement Typography, Fill, Stroke**: Wire text content, font/weight/size/LH/LS/align/italic/underline, solid fill, and stroke (fixing the POC's missing `fillOpacity`/`strokeOpacity`/`strokeLinecap` SVG pass-through if applicable in production).
7. **Implement Effects & Character/Button Poses**: Port `EFFECT_CATALOG`, `EffectEditorPopover`, `EffectRenderer`, pose grid, and button style presets where backed by production assets.
8. **Gate Timeline/Keyframe/Animation Interfaces**: Expose `supportsKeyframes` / `supportsAnimations` capability flags; keep `KeyframeButton` disabled/hidden until the timeline phase.
9. **Canvas Sync & Persistence**: Connect `onPreview` transient state to production canvas rendering and `onChange` commits to production undo/redo + Save Scene.
10. **Regression Testing**: Verify existing lessons load, edit, save, discard, and play back without data loss.

---

## 18. Functional Test Cases

### 18.1 Immediate Tests (No Timeline Required)
1. **Dynamic Section Visibility**: Select `character`, `text`, `shape` (rect vs ellipse), `button`, `group`, `video`, and nothing -> verify exact sections match the Visibility Matrix.
2. **Header Rename**: Edit object name, press `Enter` -> name updates; press `Escape` -> reverts; empty string -> reverts.
3. **Position % & Canvas Drag**: Drag object on canvas -> X%/Y% update live; edit X% to `50` -> object moves to `0.5 * canvasW`.
4. **Linked vs. Unlinked Scale**: With `scaleLinked=true`, change Scale X from `100%` to `200%` -> Scale Y becomes `200%`. Unlink -> Scale X changes independently.
5. **Layout Dimensions & Aspect Lock**: Edit W/H (min `16px` clamped), verify `transform.scale` stays unchanged.
6. **Rotation & Flip**: Enter `45°`, click Reset -> `0°`; toggle Flip H/V -> `flipX`/`flipY` toggles on canvas.
7. **Typography & Inline Text**: Edit text in panel and via canvas double-click -> both stay synchronized; `Escape` cancels inline edit.
8. **Effects**: Add `dropShadow`, edit blur/offset, toggle EyeOff, remove `-`. Add `transform3d` twice -> opens existing editor (singleton).
9. **Multi-Selection**: Select 2 objects with different X -> shows `—` (`mixed`); edit Opacity -> updates both; Animations/Pose hidden.
10. **Save & Reload / Undo & Redo**: Commit edits, undo/redo, save scene and reload -> all properties persist accurately.

### 18.2 Future Tests (Requires Timeline & Keyframe Integration)
1. **Keyframe Diamond States**: Verify `hollow` -> `active` -> `track` -> `unavailable` (outside clip bounds or locked).
2. **Auto-Keyframe Late Edit**: Enable `autoKeyframe`, move playhead to `1000ms`, drag object -> creates anchor keyframe at `0ms` and new keyframe at `1000ms` in one undo step.
3. **Effect Snapshot Keyframing**: Keyframe `dropShadow` at `0ms` and `1000ms` -> scrub playhead to `500ms` -> interpolated blur/offset/color renders.
4. **Pose Hold Keyframing**: Keyframe Pose A at `0ms` and Pose B at `1000ms` -> scrub to `500ms` -> remains Pose A (no interpolation).

---

## 19. Feature Verification Matrix

*Statuses used strictly: `Implemented and verified` (covered by passing Vitest suite + code inspection), `Implemented but not runtime verified` (inspected in code, no dedicated automated test), `Partially implemented`, `Broken`, `Not implemented`.*

| Property Section | Feature / Control | Supported Object Types | Actual Source File | Implementation Status | Verification Evidence | Dependencies | Production Migration Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Header** | Object Name Rename & Type Badge | All `SceneObject` (single); count badge (multi) | `ObjectInspector.tsx` | Implemented and verified | `ObjectInspector.test.tsx` + code inspection | `useProjectStore` | Migrate into production right-side panel header. |
| **Transform** | Position X/Y (%), Canvas Drag Sync | All `SceneObject` | `ObjectInspector.tsx`, `SceneCanvas.tsx` | Implemented and verified | `CanvasTransformKeyframing.test.tsx` | `useEditorStore.transientTransforms` | Migrate with pixel↔% adapter. |
| **Transform** | Scale X/Y (%), Link/Unlink Proportions | All `SceneObject` | `ObjectInspector.tsx` | Implemented and verified | `ObjectInspector.test.tsx`, `CanvasTransformKeyframing.test.tsx` | `useEditorStore.scaleLinked` | Migrate; keep separate from W/H. |
| **Transform** | Rotation (°) | All `SceneObject` | `ObjectInspector.tsx`, `SceneCanvas.tsx` | Implemented and verified | `CanvasTransformKeyframing.test.tsx` | `commitTransformProperties` | Migrate. |
| **Transform** | Reset Rotation, Flip H, Flip V | All `SceneObject` | `ObjectInspector.tsx` | Implemented but not runtime verified | Inspected in `ObjectInspector.tsx` L794–839 | `commitTransforms` | Migrate; consider routing through `commitTransformProperties` for keyframe consistency. |
| **Layout** | Width / Height (px), Aspect Lock, Presets | All `SceneObject` | `ObjectInspector.tsx` | Implemented and verified | `ObjectInspector.test.tsx`, `CanvasTransformKeyframing.test.tsx` | `useEditorStore.dimLinked` | Migrate. |
| **Appearance** | Initially Visible Toggle | All `SceneObject` | `ObjectInspector.tsx` | Implemented and verified | `ButtonAndTapClickFixes.test.tsx` (T03) | `updateSceneObject` | Migrate. |
| **Appearance** | Opacity (%) & Keyframe | All `SceneObject` | `ObjectInspector.tsx`, `keyframeAdapter.ts` | Implemented and verified | `ObjectInspector.test.tsx` | `changeOpacity` action | Migrate base opacity now; gate keyframe. |
| **Appearance** | Corner Radius (px) & Keyframe | `shape` (rectangle) | `ObjectInspector.tsx` | Implemented but not runtime verified | Inspected in `ObjectInspector.tsx` L1030–1098 | `geometry.radius` | Migrate base radius now; gate keyframe. |
| **Typography** | Text Content, Font, Weight, Size, LH, LS, Align, Italic, Underline | `text`, `dataDisplay` (single) | `ObjectInspector.tsx`, `InlineCanvasTextEditor.tsx` | Implemented and verified | `InlineTextEditing.test.tsx` | `inlineTextDraft` | Migrate. |
| **Fill** | Solid Color Picker, Hex, Toggle, Remove | `shape`, `text`, `dataDisplay` (single) | `ObjectInspector.tsx`, `SceneObjectContent.tsx` | Implemented but not runtime verified | Inspected in `ObjectInspector.tsx` L1240–1422 | `ColorPicker` | Migrate. |
| **Fill** | Fill Opacity (%) | `shape`, `text`, `dataDisplay` | `ObjectInspector.tsx`, `SceneObjectContent.tsx` | **Broken** (UI updates model; renderer ignores `paint.opacity`) | Inspected `SceneObjectContent.tsx` L112–182 | SVG `fillOpacity` | Fix `fillOpacity` in production renderer or hide opacity input. |
| **Stroke** | Color, Weight, Toggle, Remove | `shape` (single) | `ObjectInspector.tsx`, `SceneObjectContent.tsx` | Implemented but not runtime verified | Inspected in `ObjectInspector.tsx` L1425–1659 | `ColorPicker` | Migrate. |
| **Stroke** | Stroke Opacity (%) & Cap (`butt`/`round`/`square`) | `shape` | `ObjectInspector.tsx`, `SceneObjectContent.tsx` | **Broken** (UI updates model; renderer ignores `paint.opacity` & `cap`) | Inspected `SceneObjectContent.tsx` L117–125 | SVG `strokeOpacity`, `strokeLinecap` | Fix in production renderer or omit broken controls. |
| **Vector** | Vector Path / Node Editing | Design mode only | `objectCapabilities.ts` L79 | Not implemented (in Scene mode) | `objectCapabilities.ts` (`vector: false`) | Design mode | **Exclude** from production migration. |
| **Effects** | 7 Effects + 1 Common Keyframe/Effect | All except `video` | `ObjectInspector.tsx`, `EffectEditorPopover.tsx`, `EffectRenderer.tsx` | Implemented and verified | `ObjectInspector.test.tsx`, `effectsSystem.test.ts` | `effectRegistry.ts` | Migrate effects; gate keyframe diamond. |
| **Animations** | Style Presets, Applied Actions, Character Animations | All `SceneObject` (single) | `ObjectInspector.tsx`, `AnimationPickerPopover.tsx`, `StyleEditorPopover.tsx` | Implemented and verified | `ObjectInspector.test.tsx`, `AssetPoseAnimationLibrary.test.tsx` | Timeline & Playback | Gate behind `supportsAnimations` until timeline phase. |
| **Button** | 8 Style Poses, Reset Style, Label & Style Controls | `button` (single) | `ObjectInspector.tsx`, `buttonStyles.ts` | Implemented and verified | `ButtonAndTapClickFixes.test.tsx` | `resolveButtonVisualStyle` | Migrate if production supports dynamic buttons. |
| **Pose** | Pose Grid, Upload, Rename, Align, Reorder, Delete, Keyframe | `character`, `artwork`, `image` (single) | `ObjectInspector.tsx`, `poseUpload.ts`, `keyframeAdapter.ts` | Implemented and verified | `ObjectInspector.test.tsx`, `AssetPoseAnimationLibrary.test.tsx` | `MediaRepository`, `poses` | Migrate static pose selection; gate keyframe. |
| **Keyframes** | Unified Keyframe System (Position, Scale, Rot, W, H, Opacity, Pose, Effect) | Single selection | `propertyKeyframeAdapter.ts`, `keyframeAdapter.ts`, `effectKeyframeAdapter.ts` | Implemented and verified | `keyframeSystem.test.ts`, `CanvasTransformKeyframing.test.tsx` | Timeline engine (`playheadMs`, `clips`) | Defer to Timeline migration phase; keep diamonds disabled/hidden. |

---

## 20. Known Bugs & Limitations Discovered in POC

1. **Fill Opacity Not Rendered in Scene Mode**: `ObjectInspector.tsx` edits `firstFill.paint.opacity` (0–100%), but `SceneObjectContent.tsx` never applies `fillOpacity` to SVG `<rect>`, `<ellipse>`, `<polygon>`, or `<text>`.
2. **Stroke Opacity & Stroke Cap Not Rendered in Scene Mode**: `ObjectInspector.tsx` edits `firstStroke.paint.opacity` and `firstStroke.cap`, but `SceneObjectContent.tsx` never applies `strokeOpacity` or `strokeLinecap` to SVG shapes.
3. **Flip H/V and Reset Rotation Bypass Keyframe Adapter**: `ObjectInspector.tsx` lines 799–835 call `commitTransforms` directly rather than `commitTransformProperties`, so flipping or resetting rotation modifies `obj.transform` directly without auto-keyframing or updating existing rotation keyframes.
4. **Multi-Selection Hides Typography, Fill, and Stroke**: Although `resolveObjectCapabilities` computes `typography`, `fill`, and `stroke` across all selected objects, `ObjectInspector.tsx` (`textObj`, `paintObj`, `strokeObj`) restricts them with `!caps.isMulti`, hiding those sections on multi-select.
5. **Single Fill & Single Stroke Limit**: `ObjectInspector` disables `+` once 1 fill or 1 stroke exists (`"Renderer supports a single fill per object"`).


---

## 21. Complete TypeScript Data Models & Command Contracts

All interfaces below are extracted verbatim from `src/domain/models.ts`, `src/domain/buttonStyles.ts`, and `src/application/commands.ts` so Claude Code can implement adapters without needing POC repo access.

### 21.1 Core Geometry, Paint, Appearance, Text & Effects (`src/domain/models.ts`)

```ts
export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface TimeRange {
  startMs: Ms;
  endMs: Ms;
}

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Transform {
  position: Point;
  size: Size;
  scale?: Point;
  rotationDeg: number;
  flipX: boolean;
  flipY: boolean;
  anchor: Point;
}

export interface GradientStop {
  id: string;
  offset: number;
  color: string;
  opacity: number;
}

export type Paint =
  | { kind: 'solid'; color: string; opacity: number }
  | {
      kind: 'linearGradient' | 'radialGradient';
      stops: GradientStop[];
      start: Point;
      end: Point;
      opacity: number;
      units?: 'userSpaceOnUse' | 'objectBoundingBox';
    };

export interface Fill {
  id: string;
  paint: Paint;
  enabled: boolean;
}

export interface Stroke {
  id: string;
  paint: Paint;
  width: number;
  cap: 'butt' | 'round' | 'square';
  join: 'miter' | 'round' | 'bevel';
  dash?: number[];
  enabled?: boolean;
}

export interface EffectRGBA {
  r: number; // 0..255
  g: number; // 0..255
  b: number; // 0..255
  a: number; // 0..1
}

export interface ShadowEffectParams {
  offset: Point;
  blur: number;
  spread: number;
  color: EffectRGBA;
}

export interface BlurEffectParams {
  mode: 'uniform' | 'progressive';
  radius: number;
  start: number;
  end: number;
  from: Point;
  to: Point;
}

export type VisualEffect =
  | { id: string; kind: 'shadow'; offset: Point; blur: number; color: string; opacity: number; enabled?: boolean }
  | { id: string; kind: 'blur'; radius: number; enabled?: boolean }
  | { id: string; kind: 'glow'; radius: number; color: string; opacity: number; enabled?: boolean }
  | { id: string; kind: 'outline'; width: number; color: string; enabled?: boolean }
  | { id: string; kind: 'innerShadow'; enabled: boolean; params: ShadowEffectParams }
  | {
      id: string;
      kind: 'dropShadow';
      enabled: boolean;
      params: ShadowEffectParams & { showBehindTransparentAreas: boolean };
    }
  | { id: string; kind: 'layerBlur'; enabled: boolean; params: BlurEffectParams }
  | { id: string; kind: 'backgroundBlur'; enabled: boolean; params: BlurEffectParams }
  | {
      id: string;
      kind: 'noise';
      enabled: boolean;
      params: {
        mode: 'mono' | 'duo' | 'multi';
        size: Point;
        density: number;
        monoColor: EffectRGBA;
        duoColors: [EffectRGBA, EffectRGBA];
        opacity: number;
        seed: number;
      };
    }
  | {
      id: string;
      kind: 'texture';
      enabled: boolean;
      params: { size: Point; radius: number; clipToShape: boolean; seed: number };
    }
  | {
      id: string;
      kind: 'transform3d';
      enabled: boolean;
      params: {
        rotationX: number;
        rotationY: number;
        rotationZ: number;
        depth: number;
        origin: Point;
      };
    };

export type NewEffectKind =
  | 'innerShadow'
  | 'dropShadow'
  | 'layerBlur'
  | 'backgroundBlur'
  | 'noise'
  | 'texture'
  | 'transform3d';

export interface Appearance {
  opacity: number;
  fills: { id: string; paint: Paint; enabled: boolean }[];
  strokes: Stroke[];
  effects: VisualEffect[];
}

export interface TextStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  italic: boolean;
  underline: boolean;
  lineHeight: number;
  letterSpacing: number;
  align: 'left' | 'center' | 'right' | 'justify';
  direction: 'auto' | 'ltr' | 'rtl';
  language?: string;
}

export type PathCommand =
  | { kind: 'M' | 'L'; to: Point }
  | { kind: 'C'; control1: Point; control2: Point; to: Point }
  | { kind: 'Q'; control: Point; to: Point }
  | { kind: 'Z' };

export interface PathSegment {
  id: string;
  command: PathCommand;
}

export type Geometry =
  | { kind: 'path'; segments: PathSegment[]; fillRule: 'nonzero' | 'evenodd' }
  | { kind: 'rectangle'; radius: number }
  | { kind: 'ellipse' }
  | { kind: 'polygon'; points: Point[] }
  | { kind: 'star'; points: number; innerRatio: number }
  | { kind: 'line'; from: Point; to: Point; arrowStart: boolean; arrowEnd: boolean };
```

### 21.2 Assets, Poses, Character Animations & Buttons (`src/domain/models.ts`, `src/domain/buttonStyles.ts`)

```ts
export interface AssetBase {
  id: AssetId;
  name: string;
  origin: 'studio' | 'uploaded' | 'created' | 'generated';
  tags: string[];
  createdAt: ISODate;
  updatedAt: ISODate;
}

export interface BlobRef {
  blobId: BlobId;
  mimeType: string;
  byteLength: number;
  contentHash?: string;
}

export interface ArtworkAsset extends AssetBase {
  kind: 'artwork';
  role: 'object' | 'background';
  artworkId: ArtworkId;
  defaultPoseId?: PoseId;
  poseIds?: PoseId[];
  animationIds?: AnimationId[];
}

export interface CharacterAsset extends AssetBase {
  kind: 'character';
  originalArtworkId: ArtworkId;
  defaultPoseId: PoseId;
  poseIds: PoseId[];
  animationIds: AnimationId[];
}

export interface ImageAsset extends AssetBase {
  kind: 'image';
  role?: 'object' | 'character' | 'background';
  source: BlobRef;
  intrinsicSize: Size;
  defaultPoseId?: PoseId;
  poseIds?: PoseId[];
  animationIds?: AnimationId[];
}

export type Asset = ArtworkAsset | CharacterAsset | ImageAsset | AudioAsset | VideoAsset;

export interface CharacterPose {
  id: PoseId;
  characterAssetId: AssetId;
  name: string;
  artworkId: ArtworkId;
  origin: 'studio' | 'custom';
  imageSource?: BlobRef;
  intrinsicSize?: Size;
  registration?: Point; // Default { x: 0.5, y: 1 }
  offset?: Point;       // Default { x: 0, y: 0 }
  scale?: number;       // Default 1
}

export interface PoseSequenceFrame {
  id: string;
  poseId: PoseId;
  weight: number;
}

export interface CharacterAnimation {
  id: AnimationId;
  characterAssetId: AssetId;
  name: string;
  origin: 'studio' | 'custom';
  sequence: PoseId[];
  frames?: PoseSequenceFrame[];
  speed: 'slow' | 'normal' | 'fast';
  playback?: 'repeat';
}

export type ButtonStyleId =
  | 'kids-rounded'
  | 'pill'
  | 'soft'
  | 'outline'
  | 'solid'
  | 'playful'
  | 'gradient'
  | 'minimal';

export interface ButtonConfig {
  label: string;
  styleId: ButtonStyleId;
  cornerRadius?: number;
  fill?: string;
  gradientTo?: string;
  stroke?: string;
  strokeWidth?: number;
  textColor?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  shadowEnabled?: boolean;
  paddingX?: number;
  paddingY?: number;
}
```

### 21.3 Keyframes, ChannelTracks, Actions & Property Commands (`src/domain/models.ts`, `src/application/commands.ts`)

```ts
export interface Keyframe<T> {
  id: KeyframeId;
  timeMs: Ms;
  value: T;
  easingToNext: Easing;
  spatial?: PositionSpatialMetadata;
}

export type EffectChannelProperty = `effect:${string}`;

export interface AnimationChannel {
  id: string;
  property:
    | 'position'
    | 'scale'
    | 'x'
    | 'y'
    | 'rotation'
    | 'scaleX'
    | 'scaleY'
    | 'width'
    | 'height'
    | 'opacity'
    | 'cornerRadius'
    | 'fill'
    | 'stroke'
    | 'color'
    | 'pose'
    | 'text'
    | 'progress'
    | EffectChannelProperty;
  keyframes: Keyframe<number | string>[];
}

export type LocalTiming =
  | { kind: 'instant'; atMs: Ms }
  | { kind: 'range'; range: TimeRange; easing: Easing };

export type ActionSchedule =
  | { kind: 'objectTime'; ownerObjectId: ObjectId; timing: LocalTiming }
  | { kind: 'sceneTime'; timing: LocalTiming }
  | { kind: 'event'; delayMs: Ms; timing: LocalTiming };

export interface ActionBase {
  id: ActionId;
  sceneId: SceneId;
  name: string;
  enabled: boolean;
  target: Target;
  schedule: ActionSchedule;
  channelTracks: AnimationChannel[];
  endBehavior: 'hold' | 'restore';
}

// Property-panel relevant EditorCommand variants:
export type PropertyPanelCommand =
  | { type: 'renameScene'; sceneId: SceneId; name: string }
  | { type: 'updateScene'; sceneId: SceneId; patch: Partial<Pick<Scene, 'name' | 'background' | 'duration' | 'nextSceneId' | 'markers'>> }
  | { type: 'setSceneBackground'; sceneId: SceneId; background: Background }
  | { type: 'updateSceneObject'; objectId: ObjectId; patch: Partial<SceneObject> }
  | { type: 'removeObjectEffect'; objectId: ObjectId; effectId: string }
  | { type: 'transformObjects'; objectIds: ObjectId[]; transforms: Transform[] }
  | { type: 'addPosesToAsset'; assetId: AssetId; poses: CharacterPose[]; artworks?: ArtworkDocument[] }
  | { type: 'updatePose'; poseId: PoseId; patch: Partial<Pick<CharacterPose, 'name' | 'registration' | 'offset' | 'scale'>> }
  | { type: 'reorderPoses'; assetId: AssetId; poseIds: PoseId[] }
  | { type: 'deletePose'; assetId: AssetId; poseId: PoseId; replacementPoseId?: PoseId }
  | { type: 'addAnimation'; animation: CharacterAnimation }
  | { type: 'updateAnimation'; animationId: AnimationId; patch: Partial<CharacterAnimation> }
  | { type: 'duplicateAnimation'; animationId: AnimationId }
  | { type: 'deleteAnimation'; animationId: AnimationId; removeInstances?: boolean }
  | { type: 'addAction'; action: Action }
  | { type: 'replaceAction'; actionId: ActionId; next: Action }
  | { type: 'deleteAction'; actionId: ActionId }
  | { type: 'batch'; commands: EditorCommand[]; label?: string };
```

---

## 22. Complete Effect Controls & Rendering Specification

All 7 effects in `EFFECT_CATALOG` (`src/engines/effectRegistry.ts`) are edited via `EffectEditorPopover.tsx` and rendered via `EffectRenderer.tsx` + `SceneCanvas.tsx`.

### 22.1 Per-Effect Control Matrix

| Effect (`kind`) | UI Control | Input Type | Min | Max | Step | Default Value | Data Field |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **`innerShadow`** | Position X | `NumericScrubInput` (`px`) | — | — | `1` | `0` | `params.offset.x` |
| | Position Y | `NumericScrubInput` (`px`) | — | — | `1` | `4` | `params.offset.y` |
| | Blur | `NumericScrubInput` (`px`) | `0` | `256` | `1` | `4` | `params.blur` (`clampBlurRadius`) |
| | Spread | `NumericScrubInput` (`px`) | `-64` | `64` | `1` | `0` | `params.spread` *(Note: UI edits `spread`, SVG filter in `EffectRenderer.tsx` L193–213 does not apply `spread` for `innerShadow`)* |
| | Color | Native `<input type="color">` + Hex + Opacity % (`0–100`) | `0` | `100` | `1` | `{r:0,g:0,b:0,a:0.25}` | `params.color` |
| **`dropShadow`** | Position X | `NumericScrubInput` (`px`) | — | — | `1` | `0` | `params.offset.x` |
| | Position Y | `NumericScrubInput` (`px`) | — | — | `1` | `4` | `params.offset.y` |
| | Blur | `NumericScrubInput` (`px`) | `0` | `256` | `1` | `4` | `params.blur` |
| | Spread | `NumericScrubInput` (`px`) | `-64` | `64` | `1` | `0` | `params.spread` (`feMorphology` dilate/erode) |
| | Color | Native `<input type="color">` + Hex + Opacity % | `0` | `100` | `1` | `{r:0,g:0,b:0,a:0.25}` | `params.color` |
| | Show behind transparent areas | `<input type="checkbox">` | — | — | — | `false` | `params.showBehindTransparentAreas` |
| **`layerBlur`** | Mode | `SegmentedControl` (`uniform` \| `progressive`) | — | — | — | `'uniform'` | `params.mode` |
| | Blur *(when `uniform`)* | `NumericScrubInput` (`px`) | `0` | `256` | `1` | `4` | `params.radius` |
| | Start *(when `progressive`)* | `NumericScrubInput` (`px`) | `0` | `256` | `1` | `0` | `params.start` |
| | End *(when `progressive`)* | `NumericScrubInput` (`px`) | `0` | `256` | `1` | `4` | `params.end` *(Rendered as `(start + end) / 2` uniform `feGaussianBlur`)* |
| **`backgroundBlur`** | Mode | `SegmentedControl` (`uniform` \| `progressive`) | — | — | — | `'uniform'` | `params.mode` |
| | Blur / Start / End | `NumericScrubInput` (`px`) | `0` | `256` | `1` | `4` (`0`..`4`) | `params.radius` / `start` / `end` |
| **`noise`** | Mode | `SegmentedControl` (`mono` \| `duo` \| `multi`) | — | — | — | `'mono'` | `params.mode` |
| | Size X / Size Y | `NumericScrubInput` | `0.1` | `64` | `0.1` | `0.5` | `params.size.x`, `params.size.y` (`clampNoiseSize`) |
| | Density | `NumericScrubInput` (`%`) | `0` | `100` | `1` | `100%` (`1`) | `params.density` (`clampUnit01(pct/100)`) |
| | Color *(when `mono`)* | Color row (`EffectRGBA`) | — | — | — | `{0,0,0,0.25}` | `params.monoColor` |
| | Color 1 & 2 *(when `duo`)* | Two Color rows (`EffectRGBA`) | — | — | — | Black / White @ 0.25 | `params.duoColors[0]`, `params.duoColors[1]` *(Note: Renderer uses `monoColor` for non-`multi`)* |
| | Opacity *(when `multi`)* | `NumericScrubInput` (`%`) | `0` | `100` | `1` | `25%` (`0.25`) | `params.opacity` |
| **`texture`** | Size X / Size Y | `NumericScrubInput` | `0.1` | `64` | `0.1` | `0.5` | `params.size.x`, `params.size.y` |
| | Radius | `NumericScrubInput` (`px`) | `0` | `256` | `1` | `4` | `params.radius` |
| | Clip to shape | `<input type="checkbox">` | — | — | — | `false` | `params.clipToShape` |
| **`transform3d`** | Orientation Pad | Custom 2D pointer pad (`role="slider"`) | `-90°` | `+90°` | `1°` | `(0, 0)` | `params.rotationX`, `params.rotationY` |
| *(Singleton)* | Rotation X / Y / Z | `NumericScrubInput` (`°`) | — | — | `1` | `0` | `params.rotationX`, `rotationY`, `rotationZ` |
| | Depth | `NumericScrubInput` (`px`) | `-900` | `900` | `1` | `0` | `params.depth` |
| | Reset 3D Transform | `<button>` | — | — | — | Resets to 0 & `{0.5, 0.5}` | `params` |

### 22.2 Effect Ordering, Combination & Rendering Pipeline

1. **Storage**: Effects are stored in `obj.appearance.effects` (for `shape`, `text`, `button`, `dataDisplay`) or `obj.appearanceOverride.effects` (for `character`, `artwork`, `image`, `group`) via `getObjectEffects(obj)` and `buildEffectsPatch(obj, nextList)`.
2. **Order of Application (`EffectRenderer.tsx` & `SceneCanvas.tsx`)**:
   - Disabled effects (`eff.enabled === false`) are skipped.
   - `backgroundBlur` is rendered **behind** the object content via `<BackgroundBlurBackdrop>` (`<foreignObject>` with CSS `backdrop-filter: blur(var(--cs-bg-blur, 0px))`).
   - `texture`, `layerBlur`, `noise`, `innerShadow`, and `dropShadow` are chained sequentially in array order inside a single `<filter id="cs-eff-${obj.id}" x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">`, where each active step reads `currentIn` (starting at `'SourceGraphic'`) and outputs `eff_${step}`.
   - `transform3d` is applied as an SVG `matrix(a b c d e f)` appended to the `<g transform="...">` attribute via `compute3dSvgMatrix(eff3d, cx, cy)`.

---

## 23. Essential Working Implementation Code

### 23.1 `resolveObjectCapabilities` (`src/features/scene/panels/objectCapabilities.ts`)

```ts
export function resolveObjectCapabilities(
  objects: readonly SceneObject[],
  doc: ProjectDocument
): ObjectCapabilities {
  if (objects.length === 0) {
    return {
      isMulti: false, transform: false, layout: false, appearance: false,
      cornerRadius: false, typography: false, fill: false, stroke: false,
      vector: false, effects: false, animations: false, pose: false,
    };
  }
  const isMulti = objects.length > 1;
  const allShapes = objects.every((o) => o.kind === 'shape');
  const allRectangles = objects.every((o) => o.kind === 'shape' && o.geometry.kind === 'rectangle');
  const allTextCapable = objects.every((o) => o.kind === 'text' || o.kind === 'dataDisplay');
  const allFillCapable = objects.every((o) => o.kind === 'shape' || o.kind === 'text' || o.kind === 'dataDisplay');
  const allEffectCapable = objects.every((o) => o.kind !== 'video');

  const single = !isMulti ? objects[0] : undefined;
  const ownerAsset =
    single && (single.kind === 'character' || single.kind === 'artwork' || single.kind === 'image')
      ? doc.assets[single.assetId]
      : undefined;
  const isPoseCapable = Boolean(
    (ownerAsset && (ownerAsset.kind === 'character' || ownerAsset.kind === 'artwork' || ownerAsset.kind === 'image')) ||
      single?.kind === 'button'
  );

  return {
    isMulti, transform: true, layout: true, appearance: true,
    cornerRadius: allRectangles, typography: allTextCapable,
    fill: allFillCapable, stroke: allShapes, vector: false,
    effects: allEffectCapable, animations: !isMulti, pose: Boolean(!isMulti && isPoseCapable),
  };
}
```

### 23.2 Base Transform Helpers vs. Timeline-Dependent Commit (`ObjectInspector.tsx` & `SceneCanvas.tsx`)

For **Phase 2A (Base Property System without Timeline)**, property updates only need `commitTransforms` (persisting `transformObjects` with undo/redo) and `previewTransforms` (updating `transientTransforms` for 60fps canvas feedback):

```ts
// Coordinate conversion (Scene px <-> % of Canvas)
const toPctX = (px: number, canvasW: number) => Math.round(((px / canvasW) * 100) * 10) / 10;
const toPxX = (pct: number, canvasW: number) => Math.round((pct / 100) * canvasW);

// Linked Scale calculation (ObjectInspector.tsx L409-426)
function computeLinkedScale(
  axis: 'x' | 'y',
  pct: number,
  curScale: { x: number; y: number } | undefined,
  scaleLinked: boolean
): { x: number; y: number } {
  const nextRatio = Math.max(0.01, pct / 100);
  const curX = curScale?.x ?? 1;
  const curY = curScale?.y ?? 1;
  if (scaleLinked) {
    const prev = axis === 'x' ? curX : curY;
    const factor = prev > 0 ? nextRatio / prev : 1;
    return {
      x: axis === 'x' ? nextRatio : Math.round(Math.max(0.01, curX * factor) * 1000) / 1000,
      y: axis === 'y' ? nextRatio : Math.round(Math.max(0.01, curY * factor) * 1000) / 1000,
    };
  }
  return { x: axis === 'x' ? nextRatio : curX, y: axis === 'y' ? nextRatio : curY };
}

// Linked Dimension / Aspect Ratio calculation (ObjectInspector.tsx L462-477)
function computeLinkedSize(
  axis: 'width' | 'height',
  px: number,
  curSize: { width: number; height: number },
  dimLinked: boolean
): { width: number; height: number } {
  const clamped = Math.max(16, px);
  const { width, height } = curSize;
  if (dimLinked) {
    const ratio = axis === 'width' ? (width > 0 ? height / width : 1) : height > 0 ? width / height : 1;
    return {
      width: axis === 'width' ? clamped : Math.max(16, Math.round(clamped * ratio)),
      height: axis === 'height' ? clamped : Math.max(16, Math.round(clamped * ratio)),
    };
  }
  return { width: axis === 'width' ? clamped : width, height: axis === 'height' ? clamped : height };
}

// SVG Object Rendering Transform (SceneCanvas.tsx L821-837)
const { x, y } = t.position;
const { width, height } = t.size;
const cx = x + width / 2;
const cy = y + height / 2;
const sx = (t.flipX ? -1 : 1) * (t.scale?.x ?? 1);
const sy = (t.flipY ? -1 : 1) * (t.scale?.y ?? 1);
const transformAttr = `translate(${ox} ${oy}) rotate(${rot} ${cx} ${cy}) translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})${matrix3d ? ` ${matrix3d}` : ''}`;
```

### 23.3 `compute3dSvgMatrix` (`src/components/render/EffectRenderer.tsx` L26-62)

```ts
export function compute3dSvgMatrix(
  effect: Extract<VisualEffect, { kind: 'transform3d' }> | undefined,
  cx: number,
  cy: number
): string | undefined {
  if (!effect || effect.enabled === false) return undefined;
  const { rotationX, rotationY, rotationZ, depth } = effect.params;
  if (rotationX === 0 && rotationY === 0 && rotationZ === 0 && depth === 0) return undefined;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const cxR = Math.cos(rad(rotationX)), sxR = Math.sin(rad(rotationX));
  const cyR = Math.cos(rad(rotationY)), syR = Math.sin(rad(rotationY));
  const czR = Math.cos(rad(rotationZ)), szR = Math.sin(rad(rotationZ));
  const m00 = czR * cyR;
  const m01 = czR * syR * sxR - szR * cxR;
  const m10 = szR * cyR;
  const m11 = szR * syR * sxR + czR * cxR;
  const P = 1000;
  const persp = P / Math.max(100, P - depth);
  const a = m00 * persp, b = m10 * persp, c = m01 * persp, d = m11 * persp;
  const e = cx - a * cx - c * cy, f = cy - b * cx - d * cy;
  return `matrix(${a.toFixed(5)} ${b.toFixed(5)} ${c.toFixed(5)} ${d.toFixed(5)} ${e.toFixed(3)} ${f.toFixed(3)})`;
}
```

### 23.4 Pose Alignment & Button Style Resolution

```ts
// Pose alignment transform (SceneObjectContent.tsx L58-66)
const reg = pose?.registration ?? { x: 0.5, y: 1 };
const off = pose?.offset ?? { x: 0, y: 0 };
const sc = pose?.scale ?? 1;
const rx = x + width * reg.x;
const ry = y + height * reg.y;
const poseTransform =
  off.x !== 0 || off.y !== 0 || sc !== 1
    ? `translate(${off.x} ${off.y}) translate(${rx} ${ry}) scale(${sc}) translate(${-rx} ${-ry})`
    : undefined;
```

See `src/domain/buttonStyles.ts` (`resolveButtonVisualStyle`) and `src/features/scene/panels/propertyKeyframeAdapter.ts` (`commitTransformProperties`) in Sections 12 & 15 for the full implementations.

---

## 24. Actual JSON Examples (Extracted from POC Structures)

- **Units**: `position` & `size` are in scene pixels (default canvas `1920 × 1080` or `1280 × 720`); `scale` is a unitless multiplier (`1` = `100%`); `rotationDeg` is degrees; `opacity` is `0..1`; `timeMs` is milliseconds relative to clip start (`objectTime`).

```json
// 1. Character Object (with static poseOverrideId)
{
  "id": "obj_hen",
  "sceneId": "scene_1",
  "name": "Hen",
  "kind": "character",
  "assetId": "asset_hen",
  "poseOverrideId": "pose_hen_clap",
  "transform": {
    "position": { "x": 180, "y": 540 },
    "size": { "width": 260, "height": 280 },
    "scale": { "x": 1, "y": 1 },
    "rotationDeg": 0,
    "flipX": false,
    "flipY": false,
    "anchor": { "x": 0.5, "y": 0.5 }
  },
  "opacity": 1,
  "editorLocked": false,
  "editorHidden": false,
  "initiallyVisible": true
}
```

```json
// 2. Artwork (SVG) Object & 3. Image Object
{
  "id": "obj_svg_star",
  "sceneId": "scene_1",
  "name": "SVG Badge",
  "kind": "artwork",
  "assetId": "asset_badge_svg",
  "transform": { "position": { "x": 400, "y": 200 }, "size": { "width": 160, "height": 160 }, "rotationDeg": 0, "flipX": false, "flipY": false, "anchor": { "x": 0.5, "y": 0.5 } },
  "opacity": 1,
  "editorLocked": false,
  "editorHidden": false,
  "initiallyVisible": true
}
```
```json
{
  "id": "obj_photo",
  "sceneId": "scene_1",
  "name": "Apple Photo",
  "kind": "image",
  "assetId": "asset_apple_img",
  "fit": "fit",
  "transform": { "position": { "x": 700, "y": 220 }, "size": { "width": 240, "height": 240 }, "rotationDeg": 0, "flipX": false, "flipY": false, "anchor": { "x": 0.5, "y": 0.5 } },
  "opacity": 1,
  "editorLocked": false,
  "editorHidden": false,
  "initiallyVisible": true
}
```

```json
// 4. Text Object
{
  "id": "obj_title",
  "sceneId": "scene_1",
  "name": "Title",
  "kind": "text",
  "text": "Count the apples!",
  "style": {
    "fontFamily": "Inter",
    "fontSize": 42,
    "fontWeight": 700,
    "italic": false,
    "underline": false,
    "lineHeight": 1.2,
    "letterSpacing": 0,
    "align": "center",
    "direction": "auto"
  },
  "appearance": {
    "fills": [{ "id": "f1", "paint": { "kind": "solid", "color": "#1E293B", "opacity": 1 }, "enabled": true }],
    "strokes": [],
    "effects": []
  },
  "transform": { "position": { "x": 640, "y": 80 }, "size": { "width": 640, "height": 80 }, "rotationDeg": 0, "flipX": false, "flipY": false, "anchor": { "x": 0.5, "y": 0.5 } },
  "opacity": 1,
  "editorLocked": false,
  "editorHidden": false,
  "initiallyVisible": true
}
```

```json
// 5. Rectangle Shape (with Effects) & 6. Ellipse Shape
{
  "id": "obj_card_rect",
  "sceneId": "scene_1",
  "name": "Card",
  "kind": "shape",
  "geometry": { "kind": "rectangle", "radius": 16 },
  "appearance": {
    "fills": [{ "id": "f1", "paint": { "kind": "solid", "color": "#8B7CF6", "opacity": 1 }, "enabled": true }],
    "strokes": [{ "id": "s1", "paint": { "kind": "solid", "color": "#1E293B", "opacity": 1 }, "width": 2, "cap": "round", "join": "round", "enabled": true }],
    "effects": [
      {
        "id": "eff_ds1",
        "kind": "dropShadow",
        "enabled": true,
        "params": { "offset": { "x": 0, "y": 4 }, "blur": 8, "spread": 0, "color": { "r": 0, "g": 0, "b": 0, "a": 0.25 }, "showBehindTransparentAreas": false }
      }
    ]
  },
  "transform": { "position": { "x": 300, "y": 300 }, "size": { "width": 320, "height": 180 }, "rotationDeg": 0, "flipX": false, "flipY": false, "anchor": { "x": 0.5, "y": 0.5 } },
  "opacity": 1,
  "editorLocked": false,
  "editorHidden": false,
  "initiallyVisible": true
}
```
```json
{
  "id": "obj_circle",
  "sceneId": "scene_1",
  "name": "Dot",
  "kind": "shape",
  "geometry": { "kind": "ellipse" },
  "appearance": { "fills": [{ "id": "f1", "paint": { "kind": "solid", "color": "#56B89D", "opacity": 1 }, "enabled": true }], "strokes": [], "effects": [] },
  "transform": { "position": { "x": 900, "y": 400 }, "size": { "width": 96, "height": 96 }, "rotationDeg": 0, "flipX": false, "flipY": false, "anchor": { "x": 0.5, "y": 0.5 } },
  "opacity": 1,
  "editorLocked": false,
  "editorHidden": false,
  "initiallyVisible": true
}
```

```json
// 7. Button Object & 8. Group Object
{
  "id": "obj_btn_play",
  "sceneId": "scene_1",
  "name": "Play Button",
  "kind": "button",
  "button": { "label": "Play", "styleId": "kids-rounded" },
  "appearance": { "fills": [], "strokes": [], "effects": [] },
  "transform": { "position": { "x": 800, "y": 720 }, "size": { "width": 320, "height": 96 }, "rotationDeg": 0, "flipX": false, "flipY": false, "anchor": { "x": 0.5, "y": 0.5 } },
  "opacity": 1,
  "editorLocked": false,
  "editorHidden": false,
  "initiallyVisible": true
}
```
```json
{
  "id": "obj_group_1",
  "sceneId": "scene_1",
  "name": "Group 1",
  "kind": "group",
  "childIds": ["obj_card_rect", "obj_title"],
  "transform": { "position": { "x": 300, "y": 80 }, "size": { "width": 980, "height": 400 }, "rotationDeg": 0, "flipX": false, "flipY": false, "anchor": { "x": 0.5, "y": 0.5 } },
  "opacity": 1,
  "editorLocked": false,
  "editorHidden": false,
  "initiallyVisible": true
}
```

```json
// 9. Object Property Keyframes Action ("Property: Keyframes")
{
  "id": "actn_prop_1",
  "sceneId": "scene_1",
  "name": "Property: Keyframes",
  "enabled": true,
  "target": { "kind": "object", "objectId": "obj_card_rect" },
  "schedule": {
    "kind": "objectTime",
    "ownerObjectId": "obj_card_rect",
    "timing": { "kind": "range", "range": { "startMs": 0, "endMs": 5000 }, "easing": "linear" }
  },
  "channelTracks": [
    {
      "id": "ch_pos",
      "property": "position",
      "keyframes": [
        { "id": "k1", "timeMs": 0, "value": "{\"x\":300,\"y\":300}", "easingToNext": "linear" },
        { "id": "k2", "timeMs": 1000, "value": "{\"x\":600,\"y\":300}", "easingToNext": "linear" }
      ]
    },
    {
      "id": "ch_rot",
      "property": "rotation",
      "keyframes": [
        { "id": "k3", "timeMs": 0, "value": 0, "easingToNext": "easeInOut" },
        { "id": "k4", "timeMs": 1000, "value": 45, "easingToNext": "linear" }
      ]
    }
  ],
  "endBehavior": "hold",
  "category": "appearance",
  "spec": { "type": "changeOpacity", "opacity": 1, "transition": { "kind": "instant" } }
}
```

---

## 25. Production Compatibility & Adapter Strategy

**Mandatory Pre-Implementation Step:** Claude Code must inspect the production studio's existing object schema, canvas renderer, store/API payloads, and Save Scene workflow before writing adapter code.

| Concern | POC Representation | Production Adapter Strategy |
| :--- | :--- | :--- |
| **Position (`%` vs `px`)** | `transform.position.{x,y}` in scene px; UI displays/edits `%` of `canvasW`/`canvasH`. | If production stores `%` (`0..100`) or normalized (`0..1`), read/write directly in the adapter without converting twice. Preserve existing top-left vs. center origin semantics. |
| **Origin & Anchor** | Top-left `position`, rotation/scale around box center `(x + w/2, y + h/2)`. | If production uses center-origin coordinates, apply `x_center = x_tl + w/2` in the adapter so existing saved objects do not shift visually. |
| **Custom Size `%` vs `W/H + Scale`** | `size.{width,height}` (px) is separate from `scale.{x,y}` (multiplier). | If production previously stored a single `sizePercent` or `scale`, map `sizePercent` to `scale` (leaving intrinsic `width`/`height` intact) or vice versa, and fallback cleanly when `scale` is undefined (`{ x: 1, y: 1 }`). |
| **Opacity Range** | `0..1` in model, `0..100%` in UI. | If production stores `0..100`, normalize in adapter (`model / 100` or keep `0..100` directly). |
| **Rotation Units** | Degrees (`number`), unnormalized. | Convert radians↔degrees in adapter if production uses radians. |
| **Asset Identifiers & Types** | `assetId` referencing `doc.assets`; `kind` union (`character`, `artwork`, `image`, `shape`, `text`, `button`, `group`, `dataDisplay`, `video`). | Map production object types (`type` / `kind`) into `ObjectCapabilities` flags; preserve all existing production IDs, asset URLs/keys, and unknown fields (`...rest`). |
| **Saved Lessons & Behaviours** | Normalized `ProjectDocument` maps. | Never strip or overwrite existing behavior/trigger/rule/mapping fields on save. Only patch the edited property fields through production's existing update/save API. |

---

## 26. Known Bug Handling (Do Not Migrate Bugs)

| POC Issue | Classification | Production Implementation Requirement | Verification Test |
| :--- | :--- | :--- | :--- |
| **Fill Opacity ignored by `SceneObjectContent.tsx`** | **Bug** | Pass `fillOpacity={firstFill.paint.opacity}` to SVG `<rect>`, `<ellipse>`, `<polygon>`, `<text>` (or CSS `opacity` on fill). | Set Fill opacity to `50%` -> verify rendered SVG `fill-opacity="0.5"`. |
| **Stroke Opacity & Stroke Cap ignored by `SceneObjectContent.tsx`** | **Bug** | Pass `strokeOpacity={firstStroke.paint.opacity}` and `strokeLinecap={firstStroke.cap}` to SVG shape elements. | Set Stroke opacity `40%` and Cap `square` -> verify SVG attributes match. |
| **Reset Rotation & Flip H/V bypass `commitTransformProperties`** | **Bug** | In Phase 2A, route through `commitTransforms`. When Phase 2B+ keyframes are added, route Reset Rotation through `commitTransformProperties(..., { rotation: true })`. | Reset rotation at keyframed playhead updates keyframe; Flip toggles `flipX`/`flipY`. |
| **Single Fill & Single Stroke per object** | **Intentional Limitation** | Keep `fills.length >= 1` / `strokes.length >= 1` disable guard on `+` button unless production explicitly requires multi-fill/multi-stroke. | Clicking `+` when 1 fill exists is disabled with tooltip. |

---

## 27. Implementation Phase Boundary

- **Phase 2A — Base Property System (Implement Now)**:
  - Right-side Properties panel integration, dynamic `resolveObjectCapabilities`, Object Header rename, Transform (Position, Scale + link, Rotation + Reset + Flip), Layout (W/H + aspect lock + presets), Appearance (`initiallyVisible`, Opacity, Corner Radius), Typography + inline canvas text sync, Fill + Stroke (with renderer bug fixes), all 7 Effects + `EffectEditorPopover` + `EffectRenderer`, Static Pose selection, Button Style Poses & Button styling, Multi-selection (Transform/Layout/Appearance + `'mixed'` state), Undo/Redo, Save & Reload.
- **Future Timeline & Animation Phases (Defer — Do Not Fake)**:
  - `KeyframeButton` click handlers, `autoKeyframe`, `propertyKeyframeAdapter`, `keyframeAdapter` (opacity/pose keyframes), `effectKeyframeAdapter`, `Animations` section (`AnimationPickerPopover`, `StyleEditorPopover`, `PoseSequenceEditor`), and playhead evaluation. Keep keyframe diamonds hidden or `disabled` (`state="unavailable"`) until the timeline engine is integrated.

---

## 28. Expanded Functional Test Cases

| Test ID | Feature | Preconditions | Test Steps | Expected Results | Edge Cases | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PP-01** | Dynamic Visibility | Scene with 1 of each object kind | Select `character`, `text`, `rect`, `ellipse`, `button`, `group`, `video`, and empty canvas | Sections match Visibility Matrix (Sec 2.2) | Switching rapidly between objects updates sections without stale state | `resolveObjectCapabilities` |
| **PP-02** | Header Rename | Single object selected | Edit name to `"Hero"`, press `Enter`; then clear name and blur | `"Hero"` persists; empty input reverts to `"Hero"` | `Escape` reverts; IME composition `Enter` does not prematurely blur | Store update |
| **PP-03** | Position & Drag Sync | Object at `(192, 108)` on `1920×1080` | Drag on canvas; then type `50` in X% | Live X%/Y% updates during drag; X%=`50` moves to `x=960` | `Escape` during drag cancels with 0 undo entries | `transientTransforms` |
| **PP-04** | Linked Scale | `scaleLinked=true`, Scale `100% × 100%` | Set Scale X to `200%`; unlink and set Scale Y to `50%` | First step sets `200% × 200%`; second sets `200% × 50%` | Min clamp `1%`, max `1000%`; `size.width/height` unchanged | `scaleLinked` |
| **PP-05** | Layout & Aspect Lock | `dimLinked=true`, `200 × 100` | Set Width to `400`; then try `4` | Height becomes `200`; `4` clamps to `16` | Non-numeric input reverts on blur | `dimLinked` |
| **PP-06** | Rotation & Flip | Object at `0°` | Set Rotation `45°`, click Reset, click Flip H & Flip V | `45°` -> `0°`; `flipX`/`flipY` toggle on canvas | Negative angles (`-90°`) and `>360°` (`720°`) accepted | `commitTransforms` |
| **PP-07** | Typography & Inline | `text` object selected | Edit in panel textarea; double-click canvas and type | Both stay synced; font size (`8–240`), LH (`0.6–4`), LS (`-10–40`), align, italic, underline update canvas | Empty text or multiline `\n` renders properly | `inlineTextDraft` |
| **PP-08** | Fill & Stroke (Bug Fixes) | `shape` (rect) selected | Add Fill (`#EF4444`, `50%`); Add Stroke (`#000000`, `40%`, `4px`, `square`) | Canvas renders `fill-opacity="0.5"`, `stroke-opacity="0.4"`, `stroke-linecap="square"`; `+` disabled at 1 | Invalid hex reverts; EyeOff hides fill/stroke | SVG renderer |
| **PP-09** | All 7 Effects | `shape` selected | Add each of the 7 effects, adjust params, toggle EyeOff, remove `-` | Each renders SVG filter / `backdrop-filter` / 3D matrix; `transform3d` opens existing instance if added twice | `90°` 3D rotation & `depth=-900..900` remain finite | `EffectRenderer` |
| **PP-10** | Static Pose & Button | `character` and `button` in scene | Click pose card on character; click `"Pill"` preset & edit label on button | `poseOverrideId` updates canvas; button updates style & label | Reset Style restores preset defaults | `buttonStyles.ts` |
| **PP-11** | Multi-Selection | 2 shapes with different X & Opacity | Shift-click both; edit Opacity to `60%` | Header shows `"2 objects selected"`, X shows `—`, Opacity updates both; Animations/Pose hidden | Deleting 1 object updates selection cleanly | `commonNumber` |
| **PP-12** | Save, Reload & Legacy | Existing production lesson loaded | Edit properties, Save Scene, reload page; also test Discard Changes | Saved changes persist; Discard reverts; legacy objects keep original position/size/behaviors | Scrolling works in right-side panel | Production API |

---

## 29. Actual POC Verification Report

### 29.1 Test Execution Results

- **Full Suite Command:** `npm test` (`vitest run`)
  - **Result:** `22` test files passed, `112` tests passed, `0` failed, `0` skipped (`7.27s`).
- **Typecheck Command:** `npm run typecheck` (`tsc --noEmit`)
  - **Result:** Exited with code `0` (no TypeScript errors).
- **Targeted Property Panel Suite Command:**
  ```bash
  npx vitest run \
    src/features/scene/panels/__tests__/ObjectInspector.test.tsx \
    src/features/scene/__tests__/CanvasTransformKeyframing.test.tsx \
    src/engines/__tests__/effectsSystem.test.ts \
    src/engines/__tests__/keyframeSystem.test.ts \
    src/features/scene/__tests__/ButtonAndTapClickFixes.test.tsx \
    src/features/scene/__tests__/InlineTextEditing.test.tsx \
    src/features/scene/__tests__/Grouping.test.tsx \
    src/features/scene/panels/__tests__/AssetPoseAnimationLibrary.test.tsx
  ```
  - **Result:** `8` test files passed, `41` tests passed, `0` failed, `0` skipped (`3.76s`).
  - Per-file breakdown: `ObjectInspector.test.tsx` (8), `CanvasTransformKeyframing.test.tsx` (5), `effectsSystem.test.ts` (4), `keyframeSystem.test.ts` (3), `ButtonAndTapClickFixes.test.tsx` (8), `InlineTextEditing.test.tsx` (2), `Grouping.test.tsx` (7), `AssetPoseAnimationLibrary.test.tsx` (4).

### 29.2 Known Runtime Issues & Unverified Features

- **Runtime Test Warnings (Non-blocking):** `AssetPoseAnimationLibrary.test.tsx` logs React `act(...)` warnings during async blob/pose loading; Node 22 logs `ExperimentalWarning: localStorage is not available`.
- **Not Runtime Verified by Automated Tests:** Reset Rotation button, Flip H/V buttons, Corner Radius input/keyframe, Fill/Stroke color/weight/toggle/remove UI interactions, and `NumericScrubInput` pointer-capture drag scrubbing (verified by source inspection only).
- **Verified Broken in Scene Renderer:** Fill Opacity, Stroke Opacity, and Stroke Cap controls mutate `SceneObject.appearance`, but `SceneObjectContent.tsx` omits `fillOpacity`, `strokeOpacity`, and `strokeLinecap` from rendered SVG elements.
