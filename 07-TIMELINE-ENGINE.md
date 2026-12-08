# 07 — Motion Timeline Engine & Synchronization Reference

**Source Repository:** Canopy Studio POC  
**Git Commit Hash:** `6984872c8a77ea7b260fd423c8e9787610a51113`  
**Document Purpose:** Complete, code-first technical implementation specification and source code reference for migrating the Canopy Studio POC Motion Timeline, Keyframe Engine, Playback/Duration Engine, Audio/Activity integration, and Canvas–Properties–Timeline synchronization into the existing production studio.  
**Related Reference:** `05-PROPERTY-PANEL-PRODUCTION.md` (workspace `05-PROPERTY-PANEL.md`)

> [!IMPORTANT]
> **Architectural Constraint:** The Canopy Studio Motion Timeline uses an **object-based hierarchical layer structure** derived dynamically from persisted scene tracks, clips, actions, and event rules. Do **not** introduce numbered `V1`, `I1`, or `A1` track headers in the UI. Persisted `Track` records (`visual`, `interactive`, `audio`) are an internal storage container only; the UI presents objects, expandable property/animation/interaction child rows, activities, and audio clips directly.

---

## Table of Contents

- [Overall System Architecture & Data Flow](#overall-system-architecture--data-flow)
- [Feature 1: Object-Based Hierarchical Timeline & Layer Tree](#feature-1-object-based-hierarchical-timeline--layer-tree)
- [Feature 2: Timeline Panel, Ruler, Scrubbing, Zoom, Snapping & Resizing](#feature-2-timeline-panel-ruler-scrubbing-zoom-snapping--resizing)
- [Feature 3: Complete Keyframe Engine & Property Adapters](#feature-3-complete-keyframe-engine--property-adapters)
- [Feature 4: Easing, Spring Physics & Channel Interpolation](#feature-4-easing-spring-physics--channel-interpolation)
- [Feature 5: Timeline, Properties & Canvas Synchronization](#feature-5-timeline-properties--canvas-synchronization)
- [Feature 6: Motion, Animation Presets & Pose Integration](#feature-6-motion-animation-presets--pose-integration)
- [Feature 7: Activity & Audio Timeline Integration](#feature-7-activity--audio-timeline-integration)
- [Feature 8: Playback & Dynamic Timeline Duration Engine](#feature-8-playback--dynamic-timeline-duration-engine)
- [Feature 9: Keyboard Shortcuts, Deletion, Copy/Paste & Undo/Redo](#feature-9-keyboard-shortcuts-deletion-copypaste--undoredo)
- [Recommended Production Implementation Order](#recommended-production-implementation-order)
- [Verification Matrix & Production Regression Testing Checklist](#verification-matrix--production-regression-testing-checklist)

---

## Overall System Architecture & Data Flow

### Single Source of Truth

1. **Persisted Document Store (`useProjectStore` — `src/application/projectStore.ts`):**
   - Owns `document: ProjectDocument | null` mutated solely via `dispatch(cmd: EditorCommand, label?: string)`.
   - Uses Immer `produceWithPatches` to record `forward` and `inverse` patches in `undoStack` / `redoStack` (`MAX_HISTORY_ENTRIES = 100`).
   - Autosaved via `AutosaveCoordinator` (`src/application/autosave.ts`).
2. **Ephemeral Session Store (`useEditorStore` — `src/application/editorStore.ts`):**
   - Owns `activeSceneId`, `playheadMs`, `timelinePlaying`, `timelineLoop`, `timelineSnap`, `autoKeyframe`, `timelineCollapsed`, `expandedLayerIds`, `selectedObjectIds`, `selectedPropertyTrack`, `selectedActionId`, `selectedRuleId`, `selectedClipId`, `selectedActivityId`, `selectedKeys`, `copiedKeys`, `transientTransforms`, `manualPoseInspection`, and `preferences.timelineZoom`.

```mermaid
flowchart TB
  subgraph Stores["State Stores (Single Source of Truth)"]
    PS["useProjectStore\n(ProjectDocument + Undo/Redo)"]
    ES["useEditorStore\n(playheadMs, selection, autoKeyframe, zoom)"]
  end

  subgraph Engines["Pure Evaluation & Compilation Engines"]
    TL["engines/timeline.ts\ngetEffectiveSceneDuration, compileScene"]
    ACT["engines/actions.ts\nevaluateSceneVisualState, evaluateScalarTrack,\nevaluatePairTrack, effectChannelValue, discreteChannelValue"]
    EAS["engines/easing.ts\nsolveCubicBezier, evaluateSpringFixedDuration"]
    PB["engines/playback.ts\nLessonRuntimeController"]
  end

  subgraph UI["Studio Workspace"]
    SC["SceneCanvas.tsx\nLive render + drag/resize/rotate"]
    PP["PropertiesPanel.tsx / ObjectInspector.tsx\nAudioProperties / ActivitySetup / ClipTiming"]
    TS["TimelineShell.tsx\nRuler, Layer Tree, Keyframes, Audio/Activity Clips"]
    AUD["useTimelineAudioSync.ts\nWeb Audio playback sync"]
  end

  PS --> TL
  PS --> ACT
  ACT --> EAS
  TL --> TS
  TL --> PB
  ACT --> SC
  ACT --> PP
  ACT --> TS
  ES --> SC
  ES --> PP
  ES --> TS
  TS --> AUD
  SC -->|commitTransformProperties| PS
  PP -->|commitPropertyValue / commitOpacityValue /\ncommitPoseSelection / commitEffectInstanceUpdate| PS
  TS -->|moveClip / trimClip / replaceAction / moveKeyframeByDelta| PS
```

---

## Feature 1: Object-Based Hierarchical Timeline & Layer Tree

### 1. Feature Overview
Dynamically derives an object-based hierarchical layer tree from the active scene's persisted tracks, clips, object-local actions, and event rules. Each scene object, audio clip, and interactive activity appears as a root row; visual objects expand to show property keyframe channels (`Position`, `Scale`, `Rotation`, `Width`, `Height`, `Opacity`, `Corner radius`, `Fill`, `Stroke`, `Pose`, `effect:<id>`), applied animation presets (`Play walk`, `Bounce`, etc.), attached `On tap · <rule>` interactions, and nested group child layers.

### 2. UI Controls
- **Expand/Collapse Chevron:** `.cs-motion-row-header__chevron` (disabled/hidden when `children.length === 0 && nestedLayers.length === 0`).
- **Object Type Icon:** `Type` (text), `Square` (shape), `ImageIcon` (artwork), `User` (character), `Film` (video), `Box` (group), `Layers` (default).
- **Visibility Toggle (`Eye` / `EyeOff`):** Dispatches `updateSceneObject` with `{ editorHidden: !layer.hidden }`.
- **Lock Toggle (`Lock` / `Unlock`):** Dispatches `updateSceneObject` with `{ editorLocked: !layer.locked }`.
- **Child Property Row:** Displays property icon, label, live evaluated value readout (`.cs-motion-row-header__value`) when selected, and inline keyframe diamond toggle (`.cs-motion-row-header__key-btn`) for trackable properties.
- **Parent Layer Animation Bar:** Displays `.cs-motion-lifetime` (or `.cs-motion-single-bar` when `animStartMs === animEndMs`) with left/right trim handles and `.cs-motion-summary-key` diamonds when collapsed.

### 3. Functional Behaviour
- **No V1/I1/A1 Headers:** `buildTimelineRows` iterates `scene.trackOrder` → `trk.clipOrder` and emits `TimelineLayerRow`, `TimelineAudioRow`, and `TimelineActivityRow` directly.
- **Pure Keyframe Container Filtering:** Actions named `Property:*`, `Effect:*`, or `changePose` with a `pose` channel are rendered as property child rows (`TimelinePropertyChildRow`), not as preset bars (`TimelinePresetChildRow`).
- **Group Nesting:** `obj.kind === 'group'` recurses into `obj.childIds` with `depth + 1`, `clipStartMs = 0`, `indefinite = true`, and rolls up child `animStartMs`/`animEndMs` and `summaryKeySceneTimes` into the parent group row.
- **Selection Highlighting:** Selecting a parent object highlights its header/lane at `18%` accent mix and tints its children at `8%` accent mix (`--parent-selected`). Selecting a child property row highlights that child row and its keyframe borders (`--prop-selected`).

### 4. Data Models & Interfaces (`src/features/scene/timeline/timelineRowModel.ts`)

```ts
// Extracted from src/features/scene/timeline/timelineRowModel.ts (lines 21-115)
export interface TimelineKeyMarker {
  actionId: ActionId;
  property: string;
  keyId: KeyframeId;
  timeMs: Ms;
  sceneTimeMs: Ms;
  value: number | string;
  easingToNext: Easing;
  outOfRange: boolean;
}

export interface TimelinePropertyChildRow {
  id: string;
  kind: 'property';
  ownerId: ObjectId;
  property: string;
  label: string;
  keyframes: TimelineKeyMarker[];
}

export interface TimelinePresetChildRow {
  id: string;
  kind: 'preset';
  ownerId: ObjectId;
  actionId: ActionId;
  action: Action;
  label: string;
  startSceneMs: Ms;
  endSceneMs: Ms;
  clipStartMs: Ms;
  clipEndMs: Ms;
  enabled: boolean;
}

export interface TimelineInteractionChildRow {
  id: string;
  kind: 'interaction';
  ownerId: ObjectId;
  ruleId: RuleId;
  label: string;
}

export type TimelineChildRow =
  | TimelinePropertyChildRow
  | TimelinePresetChildRow
  | TimelineInteractionChildRow;

export interface TimelineLayerRow {
  id: string;
  kind: 'layer';
  objectId: ObjectId;
  objectKind: SceneObject['kind'];
  clipId: ClipId;
  trackId: TrackId;
  label: string;
  startMs: Ms;
  endMs: Ms;
  animStartMs: Ms | null;
  animEndMs: Ms | null;
  indefinite: boolean;
  locked: boolean;
  hidden: boolean;
  expanded: boolean;
  depth: number;
  summaryKeySceneTimes: Ms[];
  children: TimelineChildRow[];
  nestedLayers: TimelineLayerRow[];
}

export interface TimelineAudioRow {
  id: string;
  kind: 'audio';
  clipId: ClipId;
  trackId: TrackId;
  assetId: AssetId;
  label: string;
  startMs: Ms;
  endMs: Ms;
  locked: boolean;
  muted: boolean;
}

export interface TimelineActivityRow {
  id: string;
  kind: 'activity';
  activityId: ActivityId;
  clipId: ClipId;
  trackId: TrackId;
  label: string;
  startMs: Ms;
  endMs: Ms;
  blocking: boolean;
}

export type TimelineRootRow = TimelineLayerRow | TimelineAudioRow | TimelineActivityRow;
```

### 5. Actual Reference Implementation Code (`src/features/scene/timeline/timelineRowModel.ts`)

```ts
// Extracted from src/features/scene/timeline/timelineRowModel.ts (lines 117-398)
const PROPERTY_DISPLAY_NAMES: Record<string, string> = {
  position: 'Position', scale: 'Scale', rotation: 'Rotation',
  width: 'Width', height: 'Height', opacity: 'Opacity',
  cornerRadius: 'Corner radius', fill: 'Fill', stroke: 'Stroke',
  pose: 'Pose', x: 'X', y: 'Y', scaleX: 'Scale X', scaleY: 'Scale Y',
};

function resolvePropertyLabel(
  property: string,
  objEffects: ReturnType<typeof getObjectEffects>
): string {
  if (PROPERTY_DISPLAY_NAMES[property]) return PROPERTY_DISPLAY_NAMES[property]!;
  if (property.startsWith('effect:')) {
    const effId = property.slice('effect:'.length);
    const eff = objEffects.find((e) => e.id === effId);
    if (!eff) return 'Effect';
    const sameKind = objEffects.filter((e) => e.kind === eff.kind);
    const baseLabel = EFFECT_LABELS[eff.kind];
    if (sameKind.length > 1) {
      const idx = sameKind.findIndex((e) => e.id === eff.id) + 1;
      return `${baseLabel} #${idx}`;
    }
    return baseLabel;
  }
  return property;
}

function buildObjectLayerRow(
  doc: ProjectDocument, sceneId: SceneId, obj: SceneObject,
  clipId: ClipId, trackId: TrackId, clipStartMs: Ms, clipEndMs: Ms,
  indefinite: boolean, trackLocked: boolean, trackHidden: boolean,
  sceneRules: (EventRule | undefined)[], expandedLayerIds: Record<string, boolean>, depth: number
): TimelineLayerRow {
  const objEffects = getObjectEffects(obj);
  const localActions = getObjectLocalActions(doc, sceneId, obj.id);
  const propMap = new Map<string, TimelinePropertyChildRow>();
  const presetRows: TimelinePresetChildRow[] = [];
  const summaryTimeSet = new Set<Ms>();

  for (const action of localActions) {
    for (const ch of action.channelTracks) {
      if (ch.keyframes.length === 0) continue;
      let row = propMap.get(ch.property);
      if (!row) {
        row = {
          id: `row_prop_${obj.id}_${ch.property}`,
          kind: 'property', ownerId: obj.id, property: ch.property,
          label: resolvePropertyLabel(ch.property, objEffects), keyframes: [],
        };
        propMap.set(ch.property, row);
      }
      for (const key of ch.keyframes) {
        const sceneTimeMs = clipStartMs + key.timeMs;
        summaryTimeSet.add(sceneTimeMs);
        row.keyframes.push({
          actionId: action.id, property: ch.property, keyId: key.id,
          timeMs: key.timeMs, sceneTimeMs, value: key.value, easingToNext: key.easingToNext,
          outOfRange: indefinite ? sceneTimeMs < clipStartMs : sceneTimeMs > clipEndMs,
        });
      }
    }

    const isPureKeyframeContainer =
      action.name.startsWith('Property:') ||
      action.name.startsWith('Effect:') ||
      (action.category === 'appearance' &&
        action.spec.type === 'changePose' &&
        action.channelTracks.some((c) => c.property === 'pose'));

    if (!isPureKeyframeContainer && action.schedule.timing.kind === 'range') {
      const { startMs, endMs } = action.schedule.timing.range;
      presetRows.push({
        id: `row_preset_${action.id}`, kind: 'preset', ownerId: obj.id,
        actionId: action.id, action, label: action.name,
        startSceneMs: clipStartMs + startMs, endSceneMs: clipStartMs + endMs,
        clipStartMs, clipEndMs, enabled: action.enabled,
      });
    }
  }

  for (const propRow of propMap.values()) {
    propRow.keyframes.sort((a, b) => a.sceneTimeMs - b.sceneTimeMs);
  }

  const interactionRows: TimelineInteractionChildRow[] = [];
  for (const rule of sceneRules) {
    if (rule && rule.trigger.kind === 'objectTapped' && rule.trigger.objectId === obj.id) {
      interactionRows.push({
        id: `row_int_${rule.id}`, kind: 'interaction', ownerId: obj.id,
        ruleId: rule.id, label: `On tap · ${rule.name}`,
      });
    }
  }

  const children: TimelineChildRow[] = [
    ...Array.from(propMap.values()), ...presetRows, ...interactionRows,
  ];

  const nestedLayers: TimelineLayerRow[] = [];
  if (obj.kind === 'group') {
    for (const childId of obj.childIds) {
      const childObj = doc.objects[childId];
      if (!childObj) continue;
      nestedLayers.push(
        buildObjectLayerRow(
          doc, sceneId, childObj, clipId, trackId, 0, clipEndMs, true,
          trackLocked, trackHidden, sceneRules, expandedLayerIds, depth + 1
        )
      );
    }
  }

  let animStartMs: Ms | null = null;
  let animEndMs: Ms | null = null;
  const includeAnimTime = (t: Ms) => {
    if (animStartMs === null || t < animStartMs) animStartMs = t;
    if (animEndMs === null || t > animEndMs) animEndMs = t;
  };
  for (const t of summaryTimeSet) includeAnimTime(t);
  for (const p of presetRows) { includeAnimTime(p.startSceneMs); includeAnimTime(p.endSceneMs); }
  for (const nested of nestedLayers) {
    if (nested.animStartMs !== null) includeAnimTime(nested.animStartMs);
    if (nested.animEndMs !== null) includeAnimTime(nested.animEndMs);
    for (const t of nested.summaryKeySceneTimes) summaryTimeSet.add(t);
  }

  const hasExpandable = children.length > 0 || nestedLayers.length > 0;
  return {
    id: `row_layer_${obj.id}`, kind: 'layer', objectId: obj.id, objectKind: obj.kind,
    clipId, trackId, label: obj.name, startMs: clipStartMs, endMs: clipEndMs,
    animStartMs, animEndMs, indefinite,
    locked: obj.editorLocked || trackLocked, hidden: obj.editorHidden || trackHidden,
    expanded: Boolean(expandedLayerIds[obj.id]) && hasExpandable,
    depth, summaryKeySceneTimes: Array.from(summaryTimeSet).sort((a, b) => a - b),
    children, nestedLayers,
  };
}

export function buildTimelineRows(
  doc: ProjectDocument, sceneId: SceneId, expandedLayerIds: Record<string, boolean>
): TimelineRootRow[] {
  const scene = doc.scenes[sceneId];
  if (!scene) return [];
  const rootRows: TimelineRootRow[] = [];
  const sceneRules = Object.values(doc.rules).filter((r) => r && r.sceneId === sceneId);

  for (const tid of scene.trackOrder) {
    const trk = doc.tracks[tid];
    if (!trk) continue;
    for (const cid of trk.clipOrder) {
      const clip = doc.clips[cid];
      if (!clip) continue;
      if (clip.kind === 'visual') {
        const obj = doc.objects[clip.objectId];
        if (!obj) continue;
        rootRows.push(
          buildObjectLayerRow(
            doc, sceneId, obj, clip.id, trk.id, clip.range.startMs, clip.range.endMs,
            Boolean(clip.indefinite), trk.editorLocked, trk.editorHidden,
            sceneRules, expandedLayerIds, 0
          )
        );
      } else if (clip.kind === 'audio') {
        const asset = doc.assets[clip.assetId];
        rootRows.push({
          id: `row_audio_${clip.id}`, kind: 'audio', clipId: clip.id, trackId: trk.id,
          assetId: clip.assetId, label: asset?.name ?? 'Audio',
          startMs: clip.range.startMs, endMs: clip.range.endMs,
          locked: trk.editorLocked, muted: Boolean(trk.audio?.muted || clip.settings.muted),
        });
      } else if (clip.kind === 'interactive') {
        const activity = doc.activities[clip.activityId];
        if (!activity) continue;
        rootRows.push({
          id: `row_activity_${activity.id}`, kind: 'activity', activityId: activity.id,
          clipId: clip.id, trackId: trk.id, label: activity.name,
          startMs: clip.range.startMs, endMs: clip.range.endMs,
          blocking: activity.activation === 'blocking',
        });
      }
    }
  }
  return rootRows;
}
```

### 6. State Management & Event Flow
`buildTimelineRows(doc, activeSceneId, expandedLayerIds)` is memoized in `TimelineShell` and flattened into `flatRows` (`root` | `child`). Expanding a layer calls `useEditorStore.toggleLayerExpanded(objectId)`, which mutates only ephemeral UI state and never dirties `ProjectDocument`.

### 7. Dependencies
- `src/engines/effectRegistry.ts` (`EFFECT_LABELS`, `getObjectEffects`)
- `src/engines/timeline.ts` (`getObjectLocalActions`)
- `src/domain/models.ts` (`ProjectDocument`, `SceneObject`, `Action`, `EventRule`)

### 8. Production Implementation Instructions
- Keep `buildTimelineRows` as a pure selector/memoized derivation over production scene entities.
- Map production scene objects, behaviours/animations, audio clips, and interactions into `TimelineRootRow[]` without persisting derived UI rows.
- Preserve production layer ordering (top-to-bottom visual stacking).

### 9. Known Issues & Correction Code
- **POC Issue:** Clicking the inline diamond button in `TimelineShell.tsx` (L1184–1195) passes `0` for `cornerRadius`, `fill`, and `stroke` instead of reading the evaluated values.

```ts
// PROPOSED CORRECTION CODE — NOT IN POC (for TimelineShell.tsx inline key button)
const resolveTrackableVal = (prop: string) => {
  const t = evObj?.transform ?? ownerObj.transform;
  switch (prop) {
    case 'position': return JSON.stringify(t.position);
    case 'scale': return JSON.stringify(t.scale ?? { x: 1, y: 1 });
    case 'rotation': return t.rotationDeg;
    case 'width': return t.size.width;
    case 'height': return t.size.height;
    case 'cornerRadius':
      return evObj?.overrideCornerRadius ??
        (ownerObj.kind === 'shape' && ownerObj.geometry.kind === 'rectangle' ? ownerObj.geometry.radius : 0);
    case 'fill': {
      const solid = (ownerObj.kind === 'shape' || ownerObj.kind === 'text' || ownerObj.kind === 'button')
        ? ownerObj.appearance.fills.find((f) => f.enabled)?.paint : undefined;
      return JSON.stringify({
        color: evObj?.overrideColor ?? (solid?.kind === 'solid' ? solid.color : '#000000'),
        opacity: 1,
      });
    }
    case 'stroke': {
      const st = ownerObj.kind === 'shape' ? ownerObj.appearance.stroke : undefined;
      return JSON.stringify({
        color: evObj?.overrideStrokeColor ?? (st?.paint.kind === 'solid' ? st.paint.color : '#000000'),
        opacity: 1,
        width: evObj?.overrideStrokeWidth ?? st?.width ?? 1,
      });
    }
    default: return 0;
  }
};
```

### 10. Acceptance Criteria & Test Cases
- Empty scene displays `"No layers in scene"` and zero `V1`/`I1`/`A1` labels.
- Expanding/collapsing an object layer shows/hides child rows without modifying `ProjectDocument`.
- Group layers nest child objects with `depth > 0` indentation and roll up child keyframes into parent summary diamonds.

---

## Feature 2: Timeline Panel, Ruler, Scrubbing, Zoom, Snapping & Resizing

### 1. Feature Overview
Provides the bottom Motion Timeline shell (`TimelineShell.tsx`), transport toolbar, time ruler with major/minor ticks, playhead scrubbing, panel height resizing, layer column resizing, zoom/fit-to-width, grid/playhead snapping, and synchronized vertical/horizontal scrolling.

### 2. UI Controls
- **Transport:** `Jump to start` (`SkipBack`), `Play`/`Pause` (`Play`/`Pause`), `Jump to end` (`SkipForward`), `Timecode` (`0.00s`), `Loop` (`Repeat`), `Auto-keyframe` (`Diamond`), `Snapping` (`Magnet`), `Previous keyframe` (`ChevronLeft`), `Next keyframe` (`ChevronRight`), `Segment easing` (`Activity`), `Copy` (`Copy`), `Delete` (`Trash2`), `Paste` (`ClipboardPaste`).
- **Right Tools:** `Zoom out`, `Zoom in`, `Fit scene to timeline` (`Maximize2`), `Collapse/Expand` (`ChevronDown`/`ChevronUp`).
- **Resizers:** `.cs-timeline__height-resizer` (`ns-resize`, `[160, 520]px`), `.cs-timeline__col-resizer` (`ew-resize`, `[140, 360]px`).

### 3. Functional Behaviour
- **Time Ruler & Formatting:** `pxPerMs = preferences.timelineZoom || 0.12` (clamped `[0.04, 0.4]`). Tick step adapts to zoom: `pxPerMs >= 0.16 ? 500 : pxPerMs >= 0.07 ? 1000 : 2000` ms, with 4 minor ticks per major step. Labels format as `${t / 1000}s`; toolbar timecode formats as `${(ms / 1000).toFixed(2)}s`.
- **Snapping:** `snapTime(rawMs)` snaps to `50ms` grid or within `6px` of `playheadMs`, rendering `.cs-timeline__snap-guide`.
- **Auto-Expanding Scroll:** Dragging past `workspaceExtentMs` or scrolling within `200px` of `scrollWidth` extends `workspaceExtentMs` dynamically.
- **Context Menus:** Not implemented in POC.

### 4. Data Models & Interfaces (`src/application/editorStore.ts`)

```ts
// Extracted from src/application/editorStore.ts (lines 18-30, 56-97)
export interface SelectedKeyframeRef {
  actionId: ActionId;
  property: string;
  keyId: KeyframeId;
}

export interface CopiedKeyframeItem {
  property: string;
  timeOffsetMs: Ms;
  value: number | string;
  easingToNext: Easing;
}
```

### 5. Actual Reference Implementation Code (`src/features/scene/timeline/TimelineShell.tsx` & `TimelineShell.scss`)

```tsx
// Extracted from src/features/scene/timeline/TimelineShell.tsx (lines 327-664)
  const snapTime = (rawMs: Ms): Ms => {
    const clamped = Math.max(0, Math.round(rawMs));
    if (!timelineSnap) return clamped;
    const grid = 50;
    const snappedGrid = Math.round(clamped / grid) * grid;
    if (Math.abs(clamped - playheadMs) * pxPerMs < 6) {
      setSnapGuideMs(playheadMs);
      return playheadMs;
    }
    setSnapGuideMs(snappedGrid);
    return snappedGrid;
  };

  const formatTimecode = (ms: Ms) => `${(ms / 1000).toFixed(2)}s`;

  const handleRulerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const updateFromClient = (clientX: number) => {
      const x = Math.max(0, clientX - rect.left);
      const ms = Math.max(0, Math.round(x / pxPerMs));
      setPlayheadMs(ms);
      if (ms > workspaceExtentMs) setWorkspaceExtentMs(ms + 2000);
    };
    updateFromClient(e.clientX);
    const onMove = (ev: PointerEvent) => updateFromClient(ev.clientX);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startHeightResize = (e: React.PointerEvent) => {
    e.preventDefault();
    const startY = e.clientY;
    const origH = timelineHeightPx;
    const onMove = (ev: PointerEvent) => {
      setTimelineHeightPx(Math.max(160, Math.min(520, origH + (startY - ev.clientY))));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startColResize = (e: React.PointerEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const origW = headerWidthPx;
    const onMove = (ev: PointerEvent) => {
      setHeaderWidthPx(Math.max(140, Math.min(360, origW + (ev.clientX - startX))));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const fitTimelineToWidth = () => {
    const area = tracksAreaRef.current;
    if (!area || durationMs <= 0) return;
    const usable = Math.max(240, area.clientWidth - 48);
    updatePreferences({ timelineZoom: Math.max(0.04, Math.min(0.4, usable / durationMs)) });
  };
```

```scss
// Extracted from src/features/scene/timeline/TimelineShell.scss (lines 51-238)
.cs-timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  block-size: var(--cs-timeline-height, 260px);
  min-block-size: 160px;
  &--collapsed { block-size: 36px; min-block-size: 36px; }
  &__height-resizer { position: absolute; inset-block-start: -3px; inset-inline: 0; block-size: 6px; cursor: ns-resize; z-index: 20; }
  &__toolbar { display: flex; align-items: center; justify-content: space-between; block-size: 36px; padding-inline: var(--cs-space-3); background: var(--cs-bg-elevated); border-block-end: 1px solid var(--cs-border); flex-shrink: 0; }
  &__body { display: flex; flex: 1; min-block-size: 0; overflow: hidden; }
  &__headers { inline-size: var(--cs-timeline-header-width, 210px); min-inline-size: 140px; max-inline-size: 360px; flex-shrink: 0; background: var(--cs-bg-panel); overflow-y: auto; }
  &__col-resizer { inline-size: 4px; flex-shrink: 0; cursor: ew-resize; background: var(--cs-border); }
  &__lanes { flex: 1; display: flex; flex-direction: column; overflow: auto; position: relative; background: var(--cs-bg-workspace); }
  &__ruler { position: relative; block-size: 28px; flex-shrink: 0; border-block-end: 1px solid var(--cs-border); background: var(--cs-bg-elevated); cursor: ew-resize; user-select: none; position: sticky; top: 0; z-index: 11; }
  &__playhead { position: absolute; inset-block: 0; inline-size: 1px; background: var(--cs-playhead); pointer-events: none; z-index: 10; }
  &__playhead--recording { background: var(--cs-danger); }
}
```

### 6. State Management & Event Flow
`useLayoutEffect` writes `--cs-timeline-height` and `--cs-timeline-header-width` onto `timelineRef.current`. Scroll events on `.cs-timeline__headers` and `.cs-timeline__lanes` sync `scrollTop`.

### 7. Dependencies
- `useEditorStore` (`playheadMs`, `timelineCollapsed`, `timelineSnap`, `preferences.timelineZoom`)
- `Tooltip` (`src/components/ui/Tooltip.tsx`)

### 8. Production Implementation Instructions
- Mount `TimelineShell` inside the existing bottom timeline dock below the canvas.
- Store `timelineZoom` in production user preferences / store rather than POC `localStorage`.

### 9. Known Issues & Correction Code
- **POC Issue:** `handleRulerPointerDown` uses `x = Math.max(0, clientX - rect.left)` where `rect` is `.cs-timeline__ruler` (which is inside `.cs-timeline__lanes` and scrolls horizontally, so `rect.left` already accounts for `scrollLeft`). Ensure production uses the exact scrolled element rect so scrubbing stays accurate when scrolled.

### 10. Acceptance Criteria & Test Cases
- Dragging the ruler scrubs `playheadMs` smoothly and updates Canvas & Properties live.
- Zoom In/Out/Fit scales ticks and clip positions proportionally without clipping the playhead.

---

## Feature 3: Complete Keyframe Engine & Property Adapters

### 1. Feature Overview
Manages keyframe creation, toggling, auto-keyframing, updating, movement, collision rejection, and deletion across all supported object properties: `position`, `scale`, `width`, `height`, `rotation`, `opacity`, `cornerRadius`, `fill`, `stroke`, `pose` (character/artwork/image/button style), and `effect:<effectId>`.

### 2. UI Controls
- **Properties Panel `KeyframeButton` (`src/components/ui/KeyframeButton.tsx`):** 4-state diamond (`hollow`, `track`, `active`, `unavailable`, plus `mixed` in CSS).
- **Timeline Toolbar Auto-Keyframe (`Diamond`):** Toggles `autoKeyframe` (disabled during playback).
- **Timeline Keyframe Diamonds (`.cs-timeline-key`):** Click to select + seek; Shift+click for multi-select; drag horizontally to retime (`moveKeyframeByDelta`).

### 3. Functional Behaviour
- **Tolerance:** `TIME_MATCH_TOLERANCE_MS = 1` ms.
- **Active Keyframe Edit:** When `ctx.state === 'active'`, property edits overwrite the keyframe at `localTimeMs` regardless of `autoKeyframe`.
- **Auto-Keyframe ON:** If no keyframe exists at `localTimeMs` and `localTimeMs > 0` and channel is empty, seeds a `0ms` keyframe with the pre-edit value, then adds a keyframe at `localTimeMs`.
- **Auto-Keyframe OFF:**
  - Scalar/Appearance/Pose/Effect: updates base object property.
  - Transform (`commitTransformProperties`): applies delta (`dx, dy, dRot`) or ratio (`scale`, `width`, `height`) to **both** `obj.transform` and **all existing keyframes** on that channel.
- **Collision Handling:** `moveKeyframeByDelta` rejects moves within `<= 1ms` of another keyframe on the same channel.

### 4. Data Models & Interfaces (`src/features/scene/panels/propertyKeyframeAdapter.ts` & `effectKeyframeAdapter.ts`)

```ts
// Extracted from propertyKeyframeAdapter.ts (lines 16-24, 53-60, 316-323)
export type TrackableProperty =
  | 'position' | 'scale' | 'rotation' | 'width' | 'height'
  | 'cornerRadius' | 'fill' | 'stroke';

export interface PropertyKeyframeContext {
  state: KeyframeState;
  tooltip: string;
  action?: Action;
  channel?: AnimationChannel;
  localTimeMs: Ms;
  inClipBounds: boolean;
}

export type TransformPropertyKey = 'position' | 'scale' | 'rotation' | 'width' | 'height';

export interface TransformCommitItem {
  obj: SceneObject;
  preTransform: Transform;
  nextTransform: Transform;
  changedProps: Partial<Record<TransformPropertyKey, boolean>>;
}
```

### 5. Actual Reference Implementation Code

#### 5a. `src/features/scene/panels/propertyKeyframeAdapter.ts` (`getPropertyKeyframeContext`, `upsertPropertyKeys`, `togglePropertyKeyframe`, `commitPropertyValue`)

```ts
// Extracted from src/features/scene/panels/propertyKeyframeAdapter.ts (lines 39-314)
function findPropertyKeyframeAction(
  doc: ProjectDocument, sceneId: SceneId, objectId: SceneObject['id']
): Action | undefined {
  return getObjectLocalActions(doc, sceneId, objectId).find(
    (a) => a.name.startsWith('Property:') && a.schedule.kind !== 'event' && a.schedule.timing.kind === 'range'
  );
}

export function getPropertyKeyframeContext(
  doc: ProjectDocument, sceneId: SceneId, obj: SceneObject,
  property: TrackableProperty, playheadMs: Ms
): PropertyKeyframeContext {
  const label = PROPERTY_LABELS[property];
  if (obj.editorLocked) {
    return { state: 'unavailable', tooltip: `Keyframe unavailable: ${obj.name} is locked`, localTimeMs: 0, inClipBounds: false };
  }
  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipEnd = clip?.kind === 'visual' && clip.indefinite ? Number.POSITIVE_INFINITY : (clip?.range.endMs ?? Number.POSITIVE_INFINITY);
  const inClipBounds = playheadMs >= clipStart && playheadMs <= clipEnd;
  const localTimeMs = Math.max(0, Math.round(playheadMs - clipStart));
  if (!inClipBounds) {
    return { state: 'unavailable', tooltip: `Keyframe unavailable outside object clip`, localTimeMs, inClipBounds };
  }
  const action = findPropertyKeyframeAction(doc, sceneId, obj.id);
  const channel = action?.channelTracks.find((c) => c.property === property);
  const keys = channel?.keyframes ?? [];
  const hasKey = keys.some((k) => Math.abs(k.timeMs - localTimeMs) <= TIME_MATCH_TOLERANCE_MS);
  const timeSec = (playheadMs / 1000).toFixed(2);
  const state: KeyframeState = hasKey ? 'active' : keys.length > 0 ? 'track' : 'hollow';
  const tooltip = state === 'active' ? `Remove ${label} keyframe at ${timeSec}s` : `Add ${label} keyframe at ${timeSec}s`;
  return { state, tooltip, action, channel, localTimeMs, inClipBounds };
}

export function togglePropertyKeyframe(
  doc: ProjectDocument, sceneId: SceneId, obj: SceneObject,
  property: TrackableProperty, currentValue: number | string, playheadMs: Ms,
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  const ctx = getPropertyKeyframeContext(doc, sceneId, obj, property, playheadMs);
  if (!ctx.inClipBounds) return;
  if (ctx.state === 'active' && ctx.action && ctx.channel) {
    const nextKeys = ctx.channel.keyframes.filter((k) => Math.abs(k.timeMs - ctx.localTimeMs) > TIME_MATCH_TOLERANCE_MS);
    const otherChannels = ctx.action.channelTracks.filter((c) => c !== ctx.channel);
    if (nextKeys.length === 0 && otherChannels.length === 0) {
      dispatch({ type: 'deleteAction', actionId: ctx.action.id }, `Remove ${PROPERTY_LABELS[property]} track`);
      return;
    }
    const nextChannels = nextKeys.length > 0 ? [...otherChannels, { ...ctx.channel, keyframes: nextKeys }] : otherChannels;
    dispatch({ type: 'replaceAction', actionId: ctx.action.id, next: { ...ctx.action, channelTracks: nextChannels } }, `Remove ${PROPERTY_LABELS[property]} keyframe`);
    return;
  }
  upsertPropertyKeys(doc, sceneId, obj, property, [{ timeMs: ctx.localTimeMs, value: currentValue }], dispatch, `Add ${PROPERTY_LABELS[property]} keyframe`);
}

export function commitPropertyValue(
  doc: ProjectDocument, sceneId: SceneId, obj: SceneObject,
  property: TrackableProperty, nextValue: number | string, preEditBaseValue: number | string,
  playheadMs: Ms, autoKeyframe: boolean, applyBaseUpdate: () => void,
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  const ctx = getPropertyKeyframeContext(doc, sceneId, obj, property, playheadMs);
  if (ctx.state === 'active') {
    upsertPropertyKeys(doc, sceneId, obj, property, [{ timeMs: ctx.localTimeMs, value: nextValue }], dispatch, `Update ${PROPERTY_LABELS[property]} keyframe`);
    return;
  }
  if (autoKeyframe && ctx.inClipBounds && !obj.editorLocked) {
    const keysToInsert: { timeMs: Ms; value: number | string }[] = [];
    if ((!ctx.channel || ctx.channel.keyframes.length === 0) && ctx.localTimeMs > 0) {
      keysToInsert.push({ timeMs: 0, value: preEditBaseValue });
    }
    keysToInsert.push({ timeMs: ctx.localTimeMs, value: nextValue });
    upsertPropertyKeys(doc, sceneId, obj, property, keysToInsert, dispatch, `Auto-key ${PROPERTY_LABELS[property]}`);
    return;
  }
  applyBaseUpdate();
}
```

#### 5b. `src/features/scene/panels/effectKeyframeAdapter.ts` (`toggleEffectInstanceKeyframe` & `commitEffectInstanceUpdate`)

```ts
// Extracted from src/features/scene/panels/effectKeyframeAdapter.ts (lines 120-346)
export function toggleEffectInstanceKeyframe(
  doc: ProjectDocument, sceneId: SceneId, obj: SceneObject,
  effect: VisualEffect, playheadMs: Ms, dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  if (!('params' in effect)) return;
  const ctx = getEffectInstanceKeyframeContext(doc, sceneId, obj, effect, playheadMs);
  if (!ctx.inClipBounds) return;
  const propName = effectInstanceChannelName(effect.id);
  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 5000;
  const localAt = Math.max(0, Math.round(playheadMs - clipStart));
  const snapshotJson = JSON.stringify('params' in ctx.evaluatedEffect ? ctx.evaluatedEffect.params : effect.params);

  if (!ctx.action) {
    dispatch({
      type: 'addAction',
      action: {
        id: createId<'action'>('actn'), sceneId, name: 'Effect: Keyframes', enabled: true,
        target: { kind: 'object', objectId: obj.id },
        schedule: { kind: 'objectTime', ownerObjectId: obj.id, timing: { kind: 'range', range: { startMs: 0, endMs: Math.max(clipDuration, localAt + 100) }, easing: 'linear' } },
        channelTracks: [{ id: createId('channel'), property: propName, keyframes: [{ id: createId<'keyframe'>('key'), timeMs: localAt, value: snapshotJson, easingToNext: 'linear' }] }],
        endBehavior: 'hold', category: 'appearance',
        spec: { type: 'changeOpacity', opacity: obj.opacity, transition: { kind: 'instant' } },
      },
    }, 'Add effect keyframe');
    return;
  }

  const existingKeys = ctx.channel?.keyframes ?? [];
  const matchIdx = existingKeys.findIndex((k) => Math.abs(k.timeMs - ctx.localTimeMs) <= TIME_MATCH_TOLERANCE_MS);
  const nextKeys = matchIdx >= 0
    ? existingKeys.filter((_, idx) => idx !== matchIdx)
    : [...existingKeys, { id: createId<'keyframe'>('key'), timeMs: ctx.localTimeMs, value: JSON.stringify(effectChannelValue(existingKeys, ctx.localTimeMs) ?? JSON.parse(snapshotJson)), easingToNext: 'linear' as const }].sort((a, b) => a.timeMs - b.timeMs);
  const nextChannel: AnimationChannel = { id: ctx.channel?.id ?? createId('channel'), property: propName, keyframes: nextKeys };
  const otherChannels = ctx.action.channelTracks.filter((c) => c !== ctx.channel);
  dispatch({ type: 'replaceAction', actionId: ctx.action.id, next: { ...ctx.action, channelTracks: nextKeys.length > 0 ? [...otherChannels, nextChannel] : otherChannels } }, matchIdx >= 0 ? 'Remove effect keyframe' : 'Add effect keyframe');
}
```

#### 5c. `src/features/scene/panels/keyframeAdapter.ts` (`commitOpacityValue` & `commitPoseSelection`)

- `toggleOpacityKeyframe` / `commitOpacityValue` manage an `appearance` / `changeOpacity` action (`name: 'Opacity'`) with `opacity` channel (`easingToNext: 'easeInOut'`).
- `togglePoseKeyframe` / `commitPoseSelection` manage an `appearance` / `changePose` action (`name: 'Pose'`) with `pose` channel (`easingToNext: 'hold'`), supporting `character`, `artwork`, `image`, and `button` (`ButtonStyleId`).

### 6. State Management & Event Flow
All adapters read `playheadMs` and `autoKeyframe`, compute `localTimeMs = playheadMs - clip.range.startMs`, and dispatch `addAction` / `replaceAction` / `deleteAction` / `batch` to `useProjectStore`.

### 7. Dependencies
- `src/engines/timeline.ts`, `src/engines/actions.ts`, `src/domain/ids.ts`, `src/components/ui/KeyframeButton.tsx`.

### 8. Production Implementation Instructions
- Reuse production property commit pipelines; wrap them with the adapter pattern (`ctx.state === 'active'` → update key, `autoKeyframe` → seed `0ms` + insert key, otherwise → update base / propagate delta).
- Keep one common keyframe channel per effect instance (`effect:<effectId>`), not one channel per sub-parameter.

### 9. Known Issues & Correction Code
1. **`pasteKeyframesAtPlayhead` (`keyframeCommands.ts` L229):** Rejects `pose` on `artwork`, `image`, and `button`.
2. **Effect channels in `Property:` actions (`actions.ts` L756):** `evaluateSceneVisualState` skips `Property:` actions in Pass 2; if an `effect:*` channel is pasted into `Property: Keyframes`, it won't evaluate.

```ts
// PROPOSED CORRECTION CODE — NOT IN POC
// 1. In keyframeCommands.ts (L229):
if (item.property === 'pose' && !['character', 'artwork', 'image', 'button'].includes(obj.kind)) {
  return { ok: false, error: 'Cannot paste pose keyframes onto non-pose-capable object' };
}
// 2. In actions.ts evaluateSceneVisualState Pass 1 (after L748):
else if (ch.property.startsWith('effect:')) {
  const effectId = ch.property.slice('effect:'.length);
  const val = effectChannelValue(ch.keyframes, localTimeMs);
  if (effectId && val) {
    state.effectParamOverrides ??= {};
    state.effectParamOverrides[effectId] = val;
  }
}
```

### 10. Acceptance Criteria & Test Cases
- Toggling any property `KeyframeButton` creates/removes a keyframe at `playheadMs` and updates the child row in `TimelineShell`.
- Dragging on canvas with `autoKeyframe: false` shifts `obj.transform` and all existing keyframes by the same delta/ratio.
- `pose` keyframes always use `hold` easing and update character poses / button styles at exact keyframe timestamps.

---

## Feature 4: Easing, Spring Physics & Channel Interpolation

### 1. Feature Overview
Supports `Hold`, `Linear`, 6 Bézier presets, custom cubic Bézier (`x1/x2` in `[0,1]`, `y1/y2` in `[-4,4]`), and analytic damped harmonic oscillator springs (`Gentle`, `Smooth`, `Snappy`, `Bouncy`, `Custom`, `fixed-duration-v1` endpoint correction) across keyframe segments, motion paths, and animation presets.

### 2. UI Controls
- **Segment Line & Midpoint Pill (`.cs-motion-segment`, `.cs-motion-easing-pill`):** Shown on property child lanes between consecutive keyframes. Dashed line for `hold`.
- **Toolbar Easing Button (`Activity` icon):** Shown when a single keyframe with a following keyframe is selected.
- **`EasingEditorPopover.tsx`:** `Curve` / `Spring` tabs, preset dropdown, draggable Bézier handles, `X1/Y1/X2/Y2` and `Mass/Stiffness/Damping/Initial velocity` inputs, `Reset`, and live `Preview`. Locked to `Hold` for `pose` channels.

### 3. Functional Behaviour
- `solveCubicBezier` uses 8 Newton-Raphson iterations with 16-step bisection fallback.
- `evaluateSpringFixedDuration` solves `m*x'' + c*x' + k*(x - 1) = 0` and adds `(1 - rawEnd) * smoothstep(p)` so the curve always lands cleanly at `1.0` at `durationSeconds`.

### 4. Data Models & Interfaces
See `EasingPresetName`, `EasingRef`, `Easing` in `src/domain/models.ts`.

### 5. Actual Reference Implementation Code (`src/engines/easing.ts` & `src/engines/actions.ts`)

```ts
// Extracted from src/engines/easing.ts (lines 74-221)
export function solveCubicBezier(
  x1: number, y1: number, x2: number, y2: number, progress: number
): number {
  const p = Math.max(0, Math.min(1, progress));
  if (p === 0) return 0;
  if (p === 1) return 1;
  if (x1 === y1 && x2 === y2) return p;

  const cx1 = Math.max(0, Math.min(1, x1));
  const cx2 = Math.max(0, Math.min(1, x2));
  const sampleX = (u: number) => {
    const inv = 1 - u;
    return 3 * inv * inv * u * cx1 + 3 * inv * u * u * cx2 + u * u * u;
  };
  const sampleDX = (u: number) => {
    const inv = 1 - u;
    return 3 * inv * inv * cx1 + 6 * inv * u * (cx2 - cx1) + 3 * u * u * (1 - cx2);
  };
  const sampleY = (u: number) => {
    const inv = 1 - u;
    return 3 * inv * inv * u * y1 + 3 * inv * u * u * y2 + u * u * u;
  };

  let u = p, lo = 0, hi = 1;
  for (let i = 0; i < 8; i++) {
    const err = sampleX(u) - p;
    if (Math.abs(err) < 1e-6) return sampleY(u);
    if (err < 0) lo = u; else hi = u;
    const dx = sampleDX(u);
    if (Math.abs(dx) > 1e-5) {
      const next = u - err / dx;
      if (next > lo && next < hi) { u = next; continue; }
    }
    u = 0.5 * (lo + hi);
  }
  for (let i = 0; i < 16; i++) {
    const err = sampleX(u) - p;
    if (Math.abs(err) < 1e-6) break;
    if (err < 0) lo = u; else hi = u;
    u = 0.5 * (lo + hi);
  }
  return sampleY(u);
}

export function evaluateRawSpring(
  mass: number, stiffness: number, damping: number, initialVelocity: number, tSec: number
): number {
  const m = Math.max(0.1, mass), k = Math.max(1, stiffness), c = Math.max(0, damping);
  const v0 = Number.isFinite(initialVelocity) ? initialVelocity : 0;
  const t = Math.max(0, tSec);
  if (t === 0) return 0;
  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));
  const y0 = -1;
  let y = 0;
  if (zeta < 1 - 1e-4) {
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    y = Math.exp(-zeta * omega0 * t) * (y0 * Math.cos(omegaD * t) + ((v0 + zeta * omega0 * y0) / omegaD) * Math.sin(omegaD * t));
  } else if (Math.abs(zeta - 1) <= 1e-4) {
    y = Math.exp(-omega0 * t) * (y0 + (v0 + omega0 * y0) * t);
  } else {
    const sq = Math.sqrt(zeta * zeta - 1);
    const r1 = -omega0 * (zeta - sq), r2 = -omega0 * (zeta + sq);
    const C2 = (v0 - r1 * y0) / (r2 - r1);
    y = (y0 - C2) * Math.exp(r1 * t) + C2 * Math.exp(r2 * t);
  }
  return 1 + y;
}

export function evaluateSpringFixedDuration(
  ref: Extract<EasingRef, { kind: 'spring' }>, progress: number, durationSeconds: number
): number {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  const D = Math.max(0.001, durationSeconds);
  const rawT = evaluateRawSpring(ref.mass, ref.stiffness, ref.damping, ref.initialVelocity, p * D);
  const rawEnd = evaluateRawSpring(ref.mass, ref.stiffness, ref.damping, ref.initialVelocity, D);
  const smoothstep = 3 * p * p - 2 * p * p * p;
  const res = rawT + (1 - rawEnd) * smoothstep;
  return Number.isFinite(res) ? res : p;
}
```

### 6. State Management & Event Flow
Updating easing in `EasingEditorPopover` dispatches `replaceAction` updating `key.easingToNext` on the left keyframe of the segment.

### 7. Dependencies
- `src/features/scene/panels/EasingEditorPopover.tsx`

### 8. Production Implementation Instructions
- Port `easing.ts` as a pure utility module; it has zero DOM or store dependencies.

### 9. Known Issues & Correction Code
- None identified; `easingAndSpring.test.tsx` (9 tests) passes.

### 10. Acceptance Criteria & Test Cases
- Changing a segment to `hold`, `bezier`, or `spring` immediately updates canvas interpolation at intermediate `playheadMs`.

---

## Feature 5: Timeline, Properties & Canvas Synchronization

### 1. Feature Overview
Ensures real-time two-way synchronization between `SceneCanvas`, `PropertiesPanel` (`ObjectInspector`, `AudioProperties`, `ActivitySetup`, `ActionAudition`), and `TimelineShell` using `useEditorStore` for selection/playhead/transient state and `useProjectStore` for committed mutations.

### 2. UI Controls
- **Canvas:** Click/drag/resize/rotate objects; renders evaluated state (`evaluateSceneVisualState`) overlaid with `transientTransforms`.
- **Properties Panel:** Displays live `evaluatedSingle` values at `playheadMs`; routes to `AudioProperties` (`selectedClipId`), `ActionAudition` (`selectedActionId`), `ActivitySetup` (`selectedActivityId`), or `ObjectInspector` (`selectedObjectIds`).
- **Timeline:** Scrolls selected layer into view (`scrollIntoView({ block: 'nearest' })`); clicking a layer, child property, preset, audio, or activity updates the corresponding `useEditorStore` selection.

### 3. Functional Behaviour & Anti-Loop Guarantees
1. **Transient Drag Buffer:** During canvas pointer drag or `NumericScrubInput` scrub, intermediate transforms go to `useEditorStore.transientTransforms` — never `ProjectDocument`.
2. **Single Commit:** `pointerup` calls `commitTransformProperties` once and clears `transientTransforms`.
3. **Playhead Scrubbing:** `setPlayheadMs(ms)` triggers `evaluateSceneVisualState` in both `SceneCanvas` and `ObjectInspector`, updating canvas visuals and property inputs without mutating `ProjectDocument`.

### 4. Data Models & Interfaces
See `EvaluatedObjectState` in `src/engines/actions.ts` and `EditorSessionState` in `src/application/editorStore.ts`.

### 5. Actual Reference Implementation Code (`SceneCanvas.tsx`, `ObjectInspector.tsx`, `PropertiesPanel.tsx`)

```tsx
// Extracted from src/features/scene/SceneCanvas.tsx (lines 473-505 & 816-860)
    const onUp = () => {
      if (cancelled) return;
      const latestTransients = useEditorStore.getState().transientTransforms;
      if (moved) {
        const isAutoKey = useEditorStore.getState().autoKeyframe;
        const commitItems = startTransforms
          .map((startItem) => {
            const obj = doc.objects[startItem.id];
            const nextT = latestTransients[startItem.id];
            if (!obj || !nextT) return null;
            return { obj, preTransform: startItem.t, nextTransform: nextT, changedProps: { position: true } };
          })
          .filter((x): x is NonNullable<typeof x> => Boolean(x));
        if (commitItems.length > 0) {
          commitTransformProperties(doc, activeSceneId, commitItems, useEditorStore.getState().playheadMs, isAutoKey, dispatch, 'Move objects');
        }
      }
      cleanup();
    };
```

```tsx
// Extracted from src/features/scene/panels/ObjectInspector.tsx (lines 269-275)
  const evaluatedSingle = !caps.isMulti
    ? evaluateSceneVisualState(doc, sceneId, playheadMs)[primary.id]
    : undefined;
  const liveTransform = !caps.isMulti
    ? (transientTransforms[primary.id] ?? evaluatedSingle?.transform ?? primary.transform)
    : undefined;
```

### 6. State Management & Event Flow

```mermaid
sequenceDiagram
  participant User
  participant Canvas as SceneCanvas
  participant Editor as useEditorStore
  participant Props as ObjectInspector
  participant Timeline as TimelineShell
  participant Project as useProjectStore

  User->>Canvas: Drag object handle
  Canvas->>Editor: setTransientTransform(id, nextT)
  Editor-->>Props: liveTransform updates live
  User->>Canvas: pointerup
  Canvas->>Project: commitTransformProperties(..., playheadMs, autoKeyframe)
  Canvas->>Editor: clearTransientTransforms()
  Project-->>Timeline: buildTimelineRows updates keyframe diamonds
  Project-->>Canvas: evaluateSceneVisualState renders committed state
```

### 7. Dependencies
- `src/features/scene/panels/objectCapabilities.ts`
- `src/features/scene/panels/propertyKeyframeAdapter.ts`
- `src/engines/actions.ts`

### 8. Production Implementation Instructions
- Connect `TimelineShell` selection handlers directly to production's existing selection store and right-side Properties panel (`05-PROPERTY-PANEL-PRODUCTION.md`).
- Never mirror property values into local React state without keying/resetting on `objectId` + `playheadMs` or deriving directly from `evaluateSceneVisualState`.

### 9. Known Issues & Correction Code
- None in the two-way sync loop; `CanvasTransformKeyframing.test.tsx` (5 tests) and `ObjectInspector.test.tsx` (8 tests) pass.

### 10. Acceptance Criteria & Test Cases
- Selecting an object on canvas highlights its timeline row and opens its Properties panel.
- Moving the playhead updates X/Y, Scale, Rotation, Width/Height, Opacity, Fill/Stroke, Corner Radius, Effects, and Pose in Properties and Canvas simultaneously.

---

## Feature 6: Motion, Animation Presets & Pose Integration

### 1. Feature Overview
Integrates motion actions (`move`, `rotate`, `scale`, `flip`, `returnToPosition`, `bounce`, `shake`, `moveAlongPath`), appearance actions, style presets, and character pose sequences (`Play walk`, `Play speak`) underneath their owner object rows in the timeline.

### 2. UI Controls
- **Properties Panel:** `ActionShelf` / `AnimationPickerPopover` / `StyleEditorPopover` / Pose grid.
- **Timeline:** `TimelinePresetChildRow` bar (`.cs-motion-preset-bar`) with left/right trim handles; `ObjectActionClip.tsx` for action timing + arrow-key nudging (`50ms` / `Shift+Arrow` trim).

### 3. Functional Behaviour
- `assignAnimation(object, animation)` creates an `objectTime` `character` action starting at `playheadMs - clip.range.startMs`, with duration derived from `POSE_RATE_PER_SEC[animation.speed]`.
- `evaluateSceneVisualState` runs `Property:` tracks in Pass 1, then `motion`/`appearance`/`character`/`style` actions in Pass 2 so presets compose on top of keyframed base transforms.

### 4. Data Models & Interfaces
See `CharacterAnimation`, `CharacterPose`, `MotionSpec`, `AppearanceSpec`, `CharacterSpec`, `StyleAnimationSpec` in `src/domain/models.ts`.

### 5. Actual Reference Implementation Code (`src/application/assignAnimation.ts` & `src/engines/actions.ts`)

```ts
// Extracted from src/application/assignAnimation.ts (lines 8-52)
export function assignAnimation(object: SceneObject, animation: CharacterAnimation) {
  const store = useProjectStore.getState();
  if (!store.document) return;
  if (
    (object.kind !== 'character' && object.kind !== 'artwork' && object.kind !== 'image') ||
    object.assetId !== animation.characterAssetId
  ) return;
  const clip = getObjectClip(store.document, object.id);
  if (!clip) return;
  const playheadMs = useEditorStore.getState().playheadMs;
  const startMs = Math.max(0, Math.round(playheadMs - clip.range.startMs));
  const rate = POSE_RATE_PER_SEC[animation.speed];
  const cycleMs = Math.max(400, Math.round((animation.sequence.length * 1000) / Math.max(1, rate)));
  const maxLocalEnd = clip.kind === 'visual' && clip.indefinite
    ? startMs + Math.max(1000, cycleMs)
    : Math.max(startMs + 200, clip.range.endMs - clip.range.startMs);
  const endMs = Math.min(maxLocalEnd, startMs + Math.max(1000, cycleMs));
  const id = createId<'action'>('actn');
  const result = store.dispatch({
    type: 'addAction',
    action: {
      id, sceneId: object.sceneId, name: 'Play ' + animation.name, enabled: true,
      target: { kind: 'object', objectId: object.id },
      schedule: { kind: 'objectTime', ownerObjectId: object.id, timing: { kind: 'range', range: { startMs, endMs }, easing: 'linear' } },
      channelTracks: [], endBehavior: 'restore', category: 'character',
      spec: { type: 'playAnimation', animationId: animation.id },
    },
  });
  if (result.ok) {
    const editor = useEditorStore.getState();
    editor.selectAction(id);
    editor.openObjectTimeline(object.id);
  }
}
```

### 6. State Management & Event Flow
Dragging `.cs-motion-preset-bar` in `TimelineShell.tsx` (`startPresetDrag`) updates `dragPreset` locally on `pointermove` and dispatches `replaceAction` on `pointerup` with `schedule.timing.range` in object-local ms.

### 7. Dependencies
- `src/engines/styleEvaluator.ts`, `src/features/scene/motionPathGeometry.ts`

### 8. Production Implementation Instructions
- Keep applied animation timing on the timeline (`schedule.timing.range`), not in a separate duration editor in the Properties panel.

### 9. Known Issues & Correction Code
- **POC Bug (Double-Shifted Keyframes):** When dragging a parent layer's `animStartMs` bar (`startLayerAnimDrag` in `TimelineShell.tsx` L444–455), `TimelineShell` shifts `channelTracks` keyframes AND shifts `schedule.timing.range`, then dispatches `replaceAction`. `projectStore.ts` (L1358–1366) **also** detects the range shift and shifts `channelTracks` keyframes a second time!

```ts
// PROPOSED CORRECTION CODE — NOT IN POC (in projectStore.ts replaceAction)
case 'replaceAction': {
  // Do NOT implicitly mutate channelTracks keyframes inside replaceAction;
  // callers (startLayerAnimDrag, moveKeyframeByDelta) already provide the exact next.channelTracks.
  draft.actions[cmd.actionId] = cmd.next;
  return { ok: true, changedIds: [cmd.actionId] };
}
```

### 10. Acceptance Criteria & Test Cases
- Assigning `Play walk` creates a `Play walk` child row under the character object; dragging/trimming it updates playback timing without shifting unrelated keyframes.

---

## Feature 7: Activity & Audio Timeline Integration

### 1. Feature Overview
Integrates interactive activity rows (`TimelineActivityRow`), object tap-interaction child rows (`TimelineInteractionChildRow`), and audio clip rows (`TimelineAudioRow`) with live waveform rendering (`AudioWaveform`) and Web Audio playback synchronization (`useTimelineAudioSync`).

### 2. UI Controls
- **Activity Row:** `.cs-clip--interactive` bar with left/right trim handles; `.cs-states-strip` above timeline when selected.
- **Interaction Child Row:** `.cs-motion-interaction-badge` (`On tap · <rule.name>`).
- **Audio Row:** `.cs-clip--audio` bar with `AudioWaveform`, trim handles, `Volume2`/`VolumeX` mute button, and drag-and-drop audio insertion on `.cs-timeline__lanes`.

### 3. Functional Behaviour
- `useTimelineAudioSync` preloads/decodes scene audio blobs, tracks active `timeline:<clipId>` channels, detects scrub jumps (`timeDelta < -5 || timeDelta > 300`), and applies track `muted`/`solo`, clip `muted`, `playbackRate`, `loop`, `fadeInMs`, and `fadeOutMs`.

### 4. Data Models & Interfaces
See `AudioClipSettings`, `Track`, `Clip`, `ActivityBase`, `EventRule` in `src/domain/models.ts`.

### 5. Actual Reference Implementation Code (`src/features/player/useTimelineAudioSync.ts` & `src/components/render/AudioWaveform.tsx`)

```ts
// Extracted from src/features/player/useTimelineAudioSync.ts (lines 57-188)
  useEffect(() => {
    const activeMap = activeMapRef.current;
    const sceneChanged = prevSceneIdRef.current !== sceneId;
    prevSceneIdRef.current = sceneId;

    if (!playing || !doc || !sceneId || !mediaRepo || sceneChanged) {
      if (activeMap.size > 0) {
        sharedAudioEngine.stopChannelsByPrefix('timeline:');
        activeMap.clear();
      }
      prevTimeRef.current = sceneTimeMs;
      return;
    }

    const compiled = compileScene(doc, sceneId);
    if (!compiled) {
      sharedAudioEngine.stopChannelsByPrefix('timeline:');
      activeMap.clear();
      prevTimeRef.current = sceneTimeMs;
      return;
    }

    const timeDelta = sceneTimeMs - prevTimeRef.current;
    const jumped = timeDelta < -5 || timeDelta > 300;
    prevTimeRef.current = sceneTimeMs;

    const hasSolo = compiled.audioItems.some((item) => item.track.audio?.solo);
    const shouldKeep = new Set<ClipId>();

    for (const item of compiled.audioItems) {
      const asset = doc.assets[item.clip.assetId] as AudioAsset | undefined;
      if (!asset || asset.kind !== 'audio') continue;
      const { range, settings } = item.clip;
      const elapsed = sceneTimeMs - range.startMs;
      const remaining = range.endMs - sceneTimeMs;
      const sourceLength = settings.sourceRange.endMs - settings.sourceRange.startMs;
      const position = elapsed * settings.playbackRate;
      const trackPermits = item.track.enabled && !item.track.audio?.muted && (!hasSolo || Boolean(item.track.audio?.solo));
      const active = elapsed >= 0 && remaining > 0 && sourceLength > 0 && (settings.loop || position < sourceLength) && !settings.muted && trackPermits;
      if (!active) continue;

      shouldKeep.add(item.clipId);
      const channel = `timeline:${item.clipId}`;
      const fadeFactor = Math.min(1, settings.fadeInMs > 0 ? Math.max(0, elapsed / settings.fadeInMs) : 1, settings.fadeOutMs > 0 ? Math.max(0, remaining / settings.fadeOutMs) : 1);
      const gainValue = Math.max(0, Math.min(2, settings.volume * fadeFactor));
      const existing = activeMap.get(item.clipId);
      const needsRestart = !existing || existing.blobId !== asset.source.blobId || existing.loop !== settings.loop || jumped || (!existing.starting && !sharedAudioEngine.hasChannel(channel));

      if (!needsRestart && existing) {
        if (Math.abs(existing.playbackRate - settings.playbackRate) > 1e-3) {
          sharedAudioEngine.updateChannelRate(channel, settings.playbackRate);
          existing.playbackRate = settings.playbackRate;
        }
        sharedAudioEngine.updateChannelGain(channel, gainValue);
        existing.lastSceneTimeMs = sceneTimeMs;
        continue;
      }

      const offsetMs = settings.sourceRange.startMs + (settings.loop ? position % sourceLength : position);
      const offsetSec = Math.max(0, offsetMs / 1000);
      const remainingSourceSec = Math.max(0.01, (settings.sourceRange.endMs - offsetMs) / 1000 / Math.max(0.25, settings.playbackRate));
      const remainingClipSec = Math.max(0.01, remaining / 1000);
      const durationSec = settings.loop ? remainingClipSec : Math.min(remainingClipSec, remainingSourceSec);

      const stateEntry: ActiveClipPlayback = { clipId: item.clipId, blobId: asset.source.blobId, playbackRate: settings.playbackRate, loop: settings.loop, lastSceneTimeMs: sceneTimeMs, starting: true };
      activeMap.set(item.clipId, stateEntry);

      void mediaRepo.get(asset.source.blobId).then((blob) => {
        const cur = activeMap.get(item.clipId);
        if (!blob || !cur || cur !== stateEntry) return;
        void sharedAudioEngine.playBlob(channel, asset.source.blobId, blob, {
          offsetSec, durationSec, gainValue, playbackRate: settings.playbackRate,
          loop: settings.loop, loopStartSec: settings.sourceRange.startMs / 1000, loopEndSec: settings.sourceRange.endMs / 1000,
        }).finally(() => { if (activeMap.get(item.clipId) === stateEntry) stateEntry.starting = false; });
      });
    }

    for (const clipId of Array.from(activeMap.keys())) {
      if (!shouldKeep.has(clipId)) {
        sharedAudioEngine.stopChannel(`timeline:${clipId}`);
        activeMap.delete(clipId);
      }
    }
  }, [doc, sceneId, sceneTimeMs, playing, mediaRepo]);
```

### 6. State Management & Event Flow
Selecting an audio row sets `selectedClipId`; selecting an activity row sets `selectedActivityId`; selecting an interaction child sets `(selectedRuleId, ownerId)`.

### 7. Dependencies
- `src/adapters/audio/webAudioAdapter.ts` (`sharedAudioEngine`)
- `src/features/scene/panels/AudioProperties.tsx`, `ActivitySetup.tsx`

### 8. Production Implementation Instructions
- Keep activity and audio rows as flat root rows in the object-based timeline (no `I1`/`A1` headers).
- Wire audio blob fetching to production's asset/media service.

### 9. Known Issues & Correction Code
- **POC Limitation:** `TimelineShell.tsx` mute button dispatches `updateTrack` (`audio.muted`) rather than per-clip `updateAudioClip`, while `AudioProperties` toggles `clip.settings.muted`. Ensure both mute states remain synchronized in UI indicators.

### 10. Acceptance Criteria & Test Cases
- Dropping an audio asset onto the timeline inserts an audio clip at the drop timestamp and renders its waveform.
- Muting an audio row silences playback immediately during timeline scrub playback.

---

## Feature 8: Playback & Dynamic Timeline Duration Engine

### 1. Feature Overview
Computes scene playback duration dynamically from all finite authored content (`getEffectiveSceneDuration`), ignoring `indefinite: true` visual clips, and drives both editor scrub playback (`TimelineShell`) and preview/learner runtime playback (`LessonRuntimeController`).

### 2. UI Controls
- `Play` / `Pause`, `Loop`, `Jump to start`, `Jump to end` in `TimelineShell`; `Play` / `Pause` / `Restart` in `LessonPlayer`.

### 3. Functional Behaviour
- `getEffectiveSceneDuration` returns `maxEnd` across all finite visual clips, audio clips, interactive clips, `sceneTime` actions/keyframes, and `objectTime` actions/keyframes (offset by owner clip `startMs`).
- `DEFAULT_AUTO_SCENE_DURATION_MS = 5000` is used **only** when `maxEnd === 0` (empty scene or only indefinite clips at `0ms`).
- `LessonRuntimeController` compiles the scene via `compileScene`, advances `sceneTimeMs` up to `scene.durationMs`, and pauses at blocking activity boundaries.

### 4. Data Models & Interfaces
See `CompiledScene`, `CompiledLesson` in `src/engines/timeline.ts`.

### 5. Actual Reference Implementation Code (`src/engines/timeline.ts` & `src/features/scene/timeline/TimelineShell.tsx`)

```ts
// Extracted from src/engines/timeline.ts (lines 18-105)
export const DEFAULT_AUTO_SCENE_DURATION_MS: Ms = 5000;

export function getEffectiveSceneDuration(doc: ProjectDocument, sceneId: SceneId): Ms {
  const scene = doc.scenes[sceneId];
  if (!scene) return DEFAULT_AUTO_SCENE_DURATION_MS;
  let maxEnd = 0;
  let hasRelevant = false;
  const clipStartByObject = new Map<ObjectId, Ms>();

  for (const tid of scene.trackOrder) {
    const track = doc.tracks[tid];
    if (!track || !track.enabled) continue;
    for (const cid of track.clipOrder) {
      const clip = doc.clips[cid];
      if (!clip) continue;
      hasRelevant = true;
      if (clip.kind === 'visual') {
        clipStartByObject.set(clip.objectId, clip.range.startMs);
        if (clip.indefinite) {
          if (clip.range.startMs > maxEnd) maxEnd = clip.range.startMs;
          continue;
        }
      }
      if (clip.range.endMs > maxEnd) maxEnd = clip.range.endMs;
    }
  }

  for (const aid of scene.scheduledActionOrder) {
    const action = doc.actions[aid];
    if (!action || !action.enabled) continue;
    const isKeyframeContainer = action.name.startsWith('Property:') || action.name.startsWith('Effect:');
    if (action.schedule.kind === 'sceneTime') {
      hasRelevant = true;
      if (!isKeyframeContainer) {
        const end = action.schedule.timing.kind === 'range' ? action.schedule.timing.range.endMs : action.schedule.timing.atMs;
        if (end > maxEnd) maxEnd = end;
      }
      for (const ch of action.channelTracks) for (const kf of ch.keyframes) if (kf.timeMs > maxEnd) maxEnd = kf.timeMs;
    } else if (action.schedule.kind === 'objectTime') {
      const origin = clipStartByObject.get(action.schedule.ownerObjectId) ?? 0;
      hasRelevant = true;
      if (!isKeyframeContainer) {
        const localEnd = action.schedule.timing.kind === 'range' ? action.schedule.timing.range.endMs : action.schedule.timing.atMs;
        if (origin + localEnd > maxEnd) maxEnd = origin + localEnd;
      }
      for (const ch of action.channelTracks) for (const kf of ch.keyframes) if (origin + kf.timeMs > maxEnd) maxEnd = origin + kf.timeMs;
    }
  }

  if (scene.duration.mode === 'fixed') return Math.max(33, Math.round(scene.duration.endMs), maxEnd);
  return hasRelevant && maxEnd > 0 ? maxEnd : DEFAULT_AUTO_SCENE_DURATION_MS;
}
```

### 6. State Management & Event Flow
`TimelineShell` runs a `requestAnimationFrame` loop while `timelinePlaying === true`, calling `setPlayheadMs(next)`.

### 7. Dependencies
- `src/engines/timeline.ts`, `src/engines/playback.ts`

### 8. Production Implementation Instructions
- Share `getEffectiveSceneDuration` across Timeline, Preview, Learner Player, and Export so all surfaces agree on scene length.

### 9. Known Issues & Correction Code
- **POC Bug (Non-Loop Playback Never Stops):** In `TimelineShell.tsx` (L298–323), when `timelineLoop === false`, the rAF loop does not stop at `durationMs` and instead expands `workspaceExtentMs` forever.

```ts
// PROPOSED CORRECTION CODE — NOT IN POC (in TimelineShell.tsx rAF tick)
const loopEnd = Math.max(100, durationMs);
if (next >= loopEnd) {
  if (timelineLoop) {
    setPlayheadMs(0);
    rafId = requestAnimationFrame(tick);
  } else {
    setPlayheadMs(loopEnd);
    useEditorStore.getState().setTimelinePlaying(false);
  }
  return;
}
```

### 10. Acceptance Criteria & Test Cases
- Adding an animation ending at `8.5s` updates `durationMs` to `8500` automatically.
- With Loop OFF, playback stops at `durationMs`; pressing Play when `playheadMs >= durationMs` restarts from `0`.

---

## Feature 9: Keyboard Shortcuts, Deletion, Copy/Paste & Undo/Redo

### 1. Feature Overview
Centralizes keyboard navigation, Spacebar playback toggle, priority-ordered entity deletion (`deleteTimelineSelection`), keyframe copy/paste, and full Undo/Redo synchronization.

### 2. UI Controls
- Toolbar `Copy`, `Paste`, `Delete` buttons; global `keydown` listener in `useStudioShortcuts`.

### 3. Functional Behaviour
- `Space` toggles `timelinePlaying` in Scene mode unless focus is inside an input/textarea/select/contenteditable/dialog/ARIA widget (`isTypingOrDialogContext`).
- `Delete`/`Backspace` invokes `deleteTimelineSelection` (Keys → Property track/effect → Preset → Rule → Audio clip → Activity → Object).
- `Cmd/Ctrl + Z` / `Cmd/Ctrl + Shift + Z` invokes `projectStore.undo()` / `redo()`.

### 4. Data Models & Interfaces
See `EditorCommand` (`src/application/commands.ts`) and `HistoryEntry` (`src/application/projectStore.ts`).

### 5. Actual Reference Implementation Code (`src/features/scene/timeline/timelineDelete.ts` & `src/features/studio/useStudioShortcuts.ts`)

```ts
// Extracted from src/features/scene/timeline/timelineDelete.ts (lines 114-246)
export function deleteTimelineSelection(
  doc: ProjectDocument, editor: EditorSessionState, dispatch: DispatchFn
): boolean {
  if (!editor.activeSceneId) return false;
  if (editor.selectedKeys.length > 0) {
    const unlockedKeys = editor.selectedKeys.filter((k) => {
      const act = doc.actions[k.actionId];
      if (!act) return false;
      const ownerId = getActionOwnerId(act);
      return !ownerId || !isObjectOrTrackLocked(doc, ownerId);
    });
    if (unlockedKeys.length === 0) return false;
    deleteSelectedKeyframes(doc, unlockedKeys, dispatch);
    editor.setSelectedKeys([]);
    return true;
  }
  if (editor.selectedPropertyTrack) {
    const { ownerId, property } = editor.selectedPropertyTrack;
    if (isObjectOrTrackLocked(doc, ownerId)) return false;
    if (property.startsWith('effect:')) {
      const effectId = property.slice('effect:'.length);
      dispatch({ type: 'removeObjectEffect', objectId: ownerId, effectId }, 'Delete effect');
    }
    const localActions = getObjectLocalActions(doc, editor.activeSceneId, ownerId);
    let removedAny = false;
    for (const action of localActions) {
      if (action.channelTracks.some((c) => c.property === property)) {
        removedAny = true;
        dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, channelTracks: action.channelTracks.filter((c) => c.property !== property) } }, `Remove ${property} keyframes`);
      }
    }
    editor.selectPropertyTrack(null);
    return property.startsWith('effect:') ? true : removedAny;
  }
  if (editor.selectedActionId) {
    const act = doc.actions[editor.selectedActionId];
    if (!act) return false;
    const ownerId = getActionOwnerId(act);
    if (ownerId && isObjectOrTrackLocked(doc, ownerId)) return false;
    dispatch({ type: 'deleteAction', actionId: act.id }, `Delete ${act.name} animation`);
    editor.selectAction(null);
    return true;
  }
  if (editor.selectedRuleId && doc.rules[editor.selectedRuleId]) {
    dispatch({ type: 'deleteRule', ruleId: editor.selectedRuleId }, 'Delete interaction');
    editor.selectRule(null);
    return true;
  }
  if (editor.selectedClipId) {
    const clip = doc.clips[editor.selectedClipId];
    if (!clip || doc.tracks[clip.trackId]?.editorLocked) return false;
    dispatch({ type: 'deleteClip', clipId: clip.id }, 'Delete audio clip');
    editor.selectClip(null);
    return true;
  }
  if (editor.selectedActivityId && doc.activities[editor.selectedActivityId]) {
    dispatch({ type: 'deleteActivity', activityId: editor.selectedActivityId }, 'Delete activity');
    editor.selectActivity(null);
    return true;
  }
  if (editor.selectedObjectIds.length > 0) {
    const unlockedIds = editor.selectedObjectIds.filter((id) => !isObjectOrTrackLocked(doc, id));
    if (unlockedIds.length === 0) return false;
    const res = dispatch({ type: 'deleteObjects', objectIds: unlockedIds }, 'Delete object');
    if (!res.ok && typeof window !== 'undefined' && window.confirm(`${res.diagnostics[0]?.message ?? 'Referenced object'}. Remove references and delete?`)) {
      dispatch({ type: 'deleteObjects', objectIds: unlockedIds, strategy: 'removeExplicitDependencies' }, 'Delete object and references');
      editor.selectObjects([]);
      return true;
    }
    if (res.ok) { editor.selectObjects([]); return true; }
  }
  return false;
}
```

### 6. State Management & Event Flow
`useStudioShortcuts` registers a `window` capture-phase `keydown` listener so Spacebar and Delete work consistently regardless of whether Canvas, Timeline, or Properties has focus.

### 7. Dependencies
- `src/features/scene/timeline/keyframeCommands.ts`
- `src/application/clipboardService.ts`

### 8. Production Implementation Instructions
- Wire `useStudioShortcuts` guards to production modal/input selectors so text editing never triggers playback.

### 9. Known Issues & Correction Code
- **POC Issue:** `Delete` / `Backspace` works in `useStudioShortcuts`, but `ObjectActionClip.tsx` also handles `ArrowLeft`/`ArrowRight` locally; ensure global `ArrowLeft`/`ArrowRight` frame-stepping does not conflict when an action clip is focused (`ObjectActionClip` calls `e.stopPropagation()`).

### 10. Acceptance Criteria & Test Cases
- Pressing `Space` in Canvas, Properties, or Timeline toggles playback; pressing `Space` in an `<input>` types a space.
- Deleting any keyframe, property row, animation, audio clip, or object is undoable/redoable with `Cmd/Ctrl+Z`.

---

## Recommended Production Implementation Order

1. **Step 1 — Core Pure Engines:** Port `easing.ts`, `getEffectiveSceneDuration` (`timeline.ts`), and `evaluateSceneVisualState` (`actions.ts`) as shared pure functions.
2. **Step 2 — Hierarchical Row Model:** Implement `buildTimelineRows` (`timelineRowModel.ts`) over production scene objects/behaviours/audio/activities.
3. **Step 3 — Keyframe Adapters & Commands:** Implement `propertyKeyframeAdapter.ts`, `effectKeyframeAdapter.ts`, `keyframeAdapter.ts`, and `keyframeCommands.ts` wired to production undo/redo commands.
4. **Step 4 — Timeline Shell UI:** Implement `TimelineShell` (toolbar, ruler, playhead, layer tree, lanes, drag/trim, zoom, snapping, resizers) inside the existing bottom timeline area.
5. **Step 5 — Canvas & Properties Two-Way Sync:** Connect `SceneCanvas` (`transientTransforms` + `commitTransformProperties`) and right-side Properties panel (`05-PROPERTY-PANEL-PRODUCTION.md`) to `playheadMs` and `autoKeyframe`.
6. **Step 6 — Audio & Activity Sync:** Connect `AudioWaveform`, `useTimelineAudioSync`, and activity/interaction rows.
7. **Step 7 — Shortcuts, Bug Fixes & Verification:** Wire `useStudioShortcuts`, apply the 5 known POC bug fixes from Sections 1–9, and run the regression checklist.

---

## Verification Matrix & Production Regression Testing Checklist

### POC Automated Test Results (`npx vitest run` on `6984872c8a77ea7b260fd423c8e9787610a51113`)
- **Result:** `22` test files passed, `112/112` tests passed.
- **Status Summary:**
  - **Implemented & Verified:** `buildTimelineRows`, Spacebar playback + input guard, `deleteTimelineSelection`, parent/child selection highlighting, live `Position`/`Scale`/`Rotation`/`Width`/`Height` keyframing, `Opacity`/`CornerRadius`/`Fill`/`Stroke` keyframing, Pose & Button Style Pose keyframing, common per-effect keyframes, `getEffectiveSceneDuration`, `assignAnimation` + preset bars, `AudioWaveform`.
  - **Implemented (Partially Verified):** `useTimelineAudioSync` (unit tested; multi-device browser audio mix partially verified), Save/Reload & Preview/Learner parity.
  - **Broken in POC (Fix in Production):** `replaceAction` double-shifting keyframes on `startLayerAnimDrag`; non-loop `TimelineShell` playback not stopping at `durationMs`; child-row inline key button passing `0` for `cornerRadius`/`fill`/`stroke`; `pasteKeyframesAtPlayhead` rejecting `pose` on `artwork`/`image`/`button`.
  - **Not Implemented in POC:** Timeline right-click context menus.

### Production Regression Checklist
- [ ] **Spacebar Playback:** Toggles play/pause from Canvas, Properties, and Timeline; ignored inside inputs, textareas, contenteditable, and modals.
- [ ] **Dynamic Duration:** Adding/extending animations, audio, or finite clips extends `durationMs` beyond `5s`; indefinite clips do not cause infinite duration.
- [ ] **Non-Loop Stop & Restart:** Playback with Loop OFF stops cleanly at `durationMs`; pressing Play at `>= durationMs` restarts from `0`.
- [ ] **Auto-Keyframe ON/OFF:** Editing with Auto-Keyframe ON seeds `0ms` + inserts key at `playheadMs`; editing transform with Auto-Keyframe OFF shifts base + all existing keyframes by delta/ratio.
- [ ] **Effect & Pose Keyframes:** One common `effect:<id>` channel per effect; `pose` channel uses `hold` easing and updates character/button pose at playhead.
- [ ] **Deletion & Undo/Redo:** Deleting keys, property rows, animations, audio clips, activities, and objects updates Canvas, Properties, and Timeline and is 100% Undo/Redo safe.
- [ ] **Save, Reload & Learner Playback:** Saved keyframes, animations, audio trims, and indefinite lifetimes evaluate identically in Editor, Preview, and Learner Player.

---

## Appendix A: Complete Verbatim Reference Code

> [!NOTE]
> All code in this appendix is **verbatim extracted POC source code** from commit `6984872c8a77ea7b260fd423c8e9787610a51113`.

### A.1 `src/features/scene/panels/keyframeAdapter.ts` (Opacity, Character/Artwork/Image Pose & Button Style Pose)

```ts
// Original file: src/features/scene/panels/keyframeAdapter.ts (lines 50-320 & 374-682)
export function getOpacityKeyframeContext(
  doc: ProjectDocument, sceneId: SceneId, obj: SceneObject, playheadMs: Ms
): OpacityKeyframeContext {
  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipEnd = clip?.kind === 'visual' && clip.indefinite ? Number.POSITIVE_INFINITY : (clip?.range.endMs ?? Number.POSITIVE_INFINITY);
  const inClipBounds = playheadMs >= clipStart && playheadMs <= clipEnd;
  const evaluated = evaluateSceneVisualState(doc, sceneId, playheadMs)[obj.id];
  const evaluatedOpacity = evaluated?.opacity ?? obj.opacity;
  const action = findOpacityAction(doc, sceneId, obj.id);
  const origin = action?.schedule.kind === 'objectTime' ? (getObjectClip(doc, action.schedule.ownerObjectId)?.range.startMs ?? 0) : 0;
  const localTimeMs = Math.max(0, Math.round(playheadMs - origin));
  if (!inClipBounds) {
    return { state: 'unavailable', tooltip: 'Move playhead inside object clip range to keyframe opacity', evaluatedOpacity, action, localTimeMs, inClipBounds };
  }
  const channel = action?.channelTracks.find((c) => c.property === 'opacity');
  const keys = channel?.keyframes ?? [];
  const hasKeyAtPlayhead = keys.some((k) => Math.abs(k.timeMs - localTimeMs) <= TIME_MATCH_TOLERANCE_MS);
  const state: KeyframeState = hasKeyAtPlayhead ? 'active' : keys.length > 0 ? 'track' : 'hollow';
  const tooltip = state === 'active' ? 'Remove opacity keyframe at playhead' : state === 'track' ? 'Add opacity keyframe at playhead' : 'Animate opacity at playhead';
  return { state, tooltip, evaluatedOpacity, action, channel, localTimeMs, inClipBounds };
}

export function toggleOpacityKeyframe(
  doc: ProjectDocument, sceneId: SceneId, obj: SceneObject, playheadMs: Ms,
  dispatch: (cmd: EditorCommand, label?: string) => void
): void {
  const ctx = getOpacityKeyframeContext(doc, sceneId, obj, playheadMs);
  if (!ctx.inClipBounds) return;
  const clip = getObjectClip(doc, obj.id);
  const clipStart = clip?.range.startMs ?? 0;
  const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 2000;
  if (!ctx.action) {
    const localAt = Math.max(0, Math.round(playheadMs - clipStart));
    dispatch({
      type: 'addAction',
      action: {
        id: createId<'action'>('actn'), sceneId, name: 'Opacity', enabled: true,
        target: { kind: 'object', objectId: obj.id },
        schedule: { kind: 'objectTime', ownerObjectId: obj.id, timing: { kind: 'range', range: { startMs: 0, endMs: clipDuration }, easing: 'easeInOut' } },
        channelTracks: [{ id: createId('channel'), property: 'opacity', keyframes: [{ id: createId<'keyframe'>('key'), timeMs: localAt, value: ctx.evaluatedOpacity, easingToNext: 'easeInOut' }] }],
        endBehavior: 'hold', category: 'appearance',
        spec: { type: 'changeOpacity', opacity: ctx.evaluatedOpacity, transition: { kind: 'fade' } },
      },
    }, 'Add opacity keyframe');
    return;
  }
  const action = ctx.action;
  const existingKeys = ctx.channel?.keyframes ?? [];
  const matchIdx = existingKeys.findIndex((k) => Math.abs(k.timeMs - ctx.localTimeMs) <= TIME_MATCH_TOLERANCE_MS);
  const nextKeys = matchIdx >= 0
    ? existingKeys.filter((_, idx) => idx !== matchIdx)
    : [...existingKeys, { id: createId<'keyframe'>('key'), timeMs: ctx.localTimeMs, value: numericChannelValue(existingKeys, ctx.localTimeMs) ?? ctx.evaluatedOpacity, easingToNext: action.schedule.timing.kind === 'range' ? action.schedule.timing.easing : 'easeInOut' }].sort((a, b) => a.timeMs - b.timeMs);
  const nextChannel: AnimationChannel = { id: ctx.channel?.id ?? createId('channel'), property: 'opacity', keyframes: nextKeys };
  const otherChannels = action.channelTracks.filter((c) => c !== ctx.channel);
  dispatch({ type: 'replaceAction', actionId: action.id, next: { ...action, channelTracks: nextKeys.length > 0 ? [...otherChannels, nextChannel] : otherChannels } }, matchIdx >= 0 ? 'Remove opacity keyframe' : 'Add opacity keyframe');
}

export function commitOpacityValue(
  doc: ProjectDocument, sceneId: SceneId, obj: SceneObject, playheadMs: Ms, opacity01: number,
  dispatch: (cmd: EditorCommand, label?: string) => void, autoKeyframe = false
): void {
  const clamped = Math.max(0, Math.min(1, opacity01));
  const ctx = getOpacityKeyframeContext(doc, sceneId, obj, playheadMs);
  if (ctx.state === 'active' && ctx.action && ctx.channel) {
    const nextKeys = ctx.channel.keyframes.map((k) => Math.abs(k.timeMs - ctx.localTimeMs) <= TIME_MATCH_TOLERANCE_MS ? { ...k, value: clamped } : k);
    dispatch({ type: 'replaceAction', actionId: ctx.action.id, next: { ...ctx.action, channelTracks: ctx.action.channelTracks.map((c) => (c === ctx.channel ? { ...ctx.channel!, keyframes: nextKeys } : c)) } }, 'Update opacity keyframe');
    return;
  }
  if (autoKeyframe && ctx.inClipBounds && !obj.editorLocked) {
    const clip = getObjectClip(doc, obj.id);
    const clipDuration = clip ? Math.max(200, clip.range.endMs - clip.range.startMs) : 2000;
    const keys: Keyframe<number | string>[] = [];
    if ((!ctx.channel || ctx.channel.keyframes.length === 0) && ctx.localTimeMs > 0) {
      keys.push({ id: createId<'keyframe'>('key'), timeMs: 0, value: ctx.evaluatedOpacity, easingToNext: 'easeInOut' });
    }
    keys.push({ id: createId<'keyframe'>('key'), timeMs: ctx.localTimeMs, value: clamped, easingToNext: 'easeInOut' });
    if (!ctx.action) {
      dispatch({
        type: 'addAction',
        action: {
          id: createId<'action'>('actn'), sceneId, name: 'Opacity', enabled: true,
          target: { kind: 'object', objectId: obj.id },
          schedule: { kind: 'objectTime', ownerObjectId: obj.id, timing: { kind: 'range', range: { startMs: 0, endMs: clipDuration }, easing: 'easeInOut' } },
          channelTracks: [{ id: createId('channel'), property: 'opacity', keyframes: keys }],
          endBehavior: 'hold', category: 'appearance',
          spec: { type: 'changeOpacity', opacity: clamped, transition: { kind: 'fade' } },
        },
      }, 'Auto-key opacity');
      return;
    }
    const merged = [...(ctx.channel?.keyframes ?? []), ...keys].sort((a, b) => a.timeMs - b.timeMs);
    const nextChannel: AnimationChannel = { id: ctx.channel?.id ?? createId('channel'), property: 'opacity', keyframes: merged };
    const others = ctx.action.channelTracks.filter((c) => c !== ctx.channel);
    dispatch({ type: 'replaceAction', actionId: ctx.action.id, next: { ...ctx.action, channelTracks: [...others, nextChannel] } }, 'Auto-key opacity');
    return;
  }
  dispatch({ type: 'updateSceneObject', objectId: obj.id, patch: { opacity: clamped } }, 'Change opacity');
}
```

### A.2 `src/engines/actions.ts` (`evaluateScalarTrack`, `evaluatePairTrack`, `evaluatePaintTrack`, `effectChannelValue`, `discreteChannelValue`, `evaluateSceneVisualState`)

```ts
// Original file: src/engines/actions.ts (lines 113-332 & 651-821)
export function evaluateScalarTrack(
  keys: readonly { timeMs: number; value: number | string; easingToNext: Easing }[],
  time: number
): number | undefined {
  const ordered = keys.filter((k) => typeof k.value === 'number' && Number.isFinite(k.value)).sort((a, b) => a.timeMs - b.timeMs);
  const first = ordered[0];
  if (!first || time < first.timeMs) return undefined;
  if (time === first.timeMs) return Number(first.value);
  for (let i = 1; i < ordered.length; i++) {
    const left = ordered[i - 1]!, right = ordered[i]!;
    if (time <= right.timeMs) {
      const durationSeconds = Math.max(0.001, (right.timeMs - left.timeMs) / 1000);
      const u = solveCubicBezierEasing(left.easingToNext, (time - left.timeMs) / Math.max(1, right.timeMs - left.timeMs), durationSeconds);
      return lerp(Number(left.value), Number(right.value), u);
    }
  }
  return Number(ordered[ordered.length - 1]!.value);
}

export function evaluatePairTrack(
  keys: readonly Keyframe<number | string>[], time: number
): Point | undefined {
  const ordered = keys.filter((k) => typeof k.value === 'string' && k.value.startsWith('{')).sort((a, b) => a.timeMs - b.timeMs);
  const first = ordered[0];
  if (!first || time < first.timeMs) return undefined;
  try {
    if (time === first.timeMs) return JSON.parse(String(first.value)) as Point;
    for (let i = 1; i < ordered.length; i++) {
      const left = ordered[i - 1]!, right = ordered[i]!;
      if (time <= right.timeMs) {
        if (normalizeEasing(left.easingToNext).kind === 'hold') {
          return time >= right.timeMs ? (JSON.parse(String(right.value)) as Point) : (JSON.parse(String(left.value)) as Point);
        }
        const durationSeconds = Math.max(0.001, (right.timeMs - left.timeMs) / 1000);
        const u = solveCubicBezierEasing(left.easingToNext, (time - left.timeMs) / Math.max(1, right.timeMs - left.timeMs), durationSeconds);
        const p0 = JSON.parse(String(left.value)) as Point;
        const p3 = JSON.parse(String(right.value)) as Point;
        if (left.spatial?.outgoingSegmentMode === 'cubic') {
          const out = left.spatial.outgoing ?? { x: 0, y: 0 };
          const inc = right.spatial?.incoming ?? { x: 0, y: 0 };
          const p1 = { x: p0.x + out.x, y: p0.y + out.y }, p2 = { x: p3.x + inc.x, y: p3.y + inc.y };
          const inv = 1 - u;
          return {
            x: inv ** 3 * p0.x + 3 * inv ** 2 * u * p1.x + 3 * inv * u ** 2 * p2.x + u ** 3 * p3.x,
            y: inv ** 3 * p0.y + 3 * inv ** 2 * u * p1.y + 3 * inv * u ** 2 * p2.y + u ** 3 * p3.y,
          };
        }
        return { x: lerp(p0.x, p3.x, u), y: lerp(p0.y, p3.y, u) };
      }
    }
    return JSON.parse(String(ordered[ordered.length - 1]!.value)) as Point;
  } catch { return undefined; }
}

export function discreteChannelValue(
  keys: readonly { timeMs: number; value: number | string }[], time: number
): string | undefined {
  const ordered = keys.filter((k) => typeof k.value === 'string' && k.value.length > 0).sort((a, b) => a.timeMs - b.timeMs);
  let active: string | undefined;
  for (const key of ordered) {
    if (key.timeMs <= time) active = String(key.value);
    else break;
  }
  return active;
}
```

### A.3 `src/features/studio/useStudioShortcuts.ts` (Spacebar, Navigation, Delete, Undo/Redo)

```ts
// Original file: src/features/studio/useStudioShortcuts.ts (lines 14-40 & 144-210)
const TEXT_OR_NATIVE_SPACE_SELECTOR = [
  'input', 'textarea', 'select', '[contenteditable]', '[role="textbox"]',
  '[role="spinbutton"]', '[role="combobox"]', '[role="listbox"]', '[role="option"]',
  '[role="menuitem"]', '[role="menu"]', '[role="checkbox"]', '[role="switch"]',
  '[role="radio"]', '[role="slider"]',
].join(', ');

function isTypingOrDialogContext(target: EventTarget | null): boolean {
  if (typeof document !== 'undefined' && document.querySelector('[role="dialog"][aria-modal="true"], [role="dialog"]')) return true;
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  if (target.closest('[role="dialog"], [aria-modal="true"]')) return true;
  return Boolean(target.closest(TEXT_OR_NATIVE_SPACE_SELECTOR));
}

// Inside onKeyDown:
if (!isDesign && (e.code === 'Space' || e.key === ' ')) {
  e.preventDefault();
  if (e.repeat) return;
  editor.toggleTimelinePlaying();
  return;
}
if (!isDesign && doc && editor.activeSceneId) {
  const durationMs = getEffectiveSceneDuration(doc, editor.activeSceneId);
  const fpsNum = doc.settings.frameRate?.numerator ?? 30;
  const fpsDen = doc.settings.frameRate?.denominator ?? 1;
  const frameMs = Math.max(10, Math.round((1000 * fpsDen) / Math.max(1, fpsNum)));
  if (e.key === 'Home') { e.preventDefault(); editor.setPlayheadMs(0); return; }
  if (e.key === 'End') { e.preventDefault(); editor.setPlayheadMs(durationMs); return; }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    const step = e.shiftKey ? frameMs * 10 : frameMs;
    editor.setPlayheadMs(e.key === 'ArrowRight' ? editor.playheadMs + step : Math.max(0, editor.playheadMs - step));
    return;
  }
}
if (!isDesign && doc && (e.key === 'Delete' || e.key === 'Backspace')) {
  e.preventDefault();
  deleteTimelineSelection(doc, editor, useProjectStore.getState().dispatch);
  return;
}
```
