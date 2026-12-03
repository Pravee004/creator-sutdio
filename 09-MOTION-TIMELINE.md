# 09 — Dynamic Motion Timeline

## 1. Dynamic Layer-Based Hierarchy

The Motion Timeline derives its row hierarchy dynamically from the active scene's tracks, clips, object-local actions, keyframe channels, audio clips, and interactions (`buildTimelineRows` in `src/features/scene/timeline/timelineRowModel.ts`), without fixed `V1`/`I1`/`A1` lanes.

- **Visual object layers**: Object lifetime bar with left/right trim handles and expandable child rows (`Position`, `Scale`, `Rotation`, `Size`, `Opacity`, `Pose`, `Effects`, `Animation presets`, `Attached interactions`).
- **Audio layers**: Audio clip bar with waveform rendering (`AudioWaveform`), left/right trim handles, and mute control.
- **Interaction / Activity layers**: Interactive activity bar (e.g., Multiple Choice, Tap/Click, Drag & Drop) with move and left/right trim handles.

## 2. Unlimited Timeline & Indefinite Object Lifetimes

- No fixed 5-second timeline cap and no manual scene duration configuration required: the timeline starts at `0s` and extends indefinitely as needed.
- **Object lifetimes (`indefinite?: boolean` on visual clips)**:
  - Newly added objects have a start time (`range.startMs`, default `0ms`) and `indefinite: true`, so they remain visible indefinitely after their start time unless an explicit end time or exit/visibility behavior is configured.
  - Indefinite object lifetimes are **ignored** when calculating the effective playback duration so they never cause infinite playback.
  - Trimming a visual clip's right edge or setting an explicit end time in `ClipTiming` sets `indefinite: false` and a finite `range.endMs`.
- `getEffectiveSceneDuration(doc, sceneId)` in `src/engines/timeline.ts` is the single shared duration calculation used by the timeline, `LessonRuntimeController`, preview, and export (`videoExport` / `exportEngine`).
- It computes the maximum finite authored endpoint across:
  - Explicit (non-indefinite) visual clips, audio clips, and interactive activity clips.
  - `sceneTime` actions and their channel keyframes.
  - `objectTime` actions and their channel keyframes (offset by their owner clip's `startMs`).
- When content is added, moved, resized, or deleted, the effective playback duration recalculates automatically.
- The time ruler and scrollable workspace extend automatically during live drag operations beyond the visible range.

## 3. Loop & End-of-Scene Playback

- **Loop enabled**: Plays from `0` to the effective scene duration (`durationMs`) and repeats from `0`.
- **Loop disabled**: Stops cleanly at `durationMs` (the last occupied endpoint). Pressing Play while at `>= durationMs` restarts from `0`.
- Interactive pause-and-wait behavior is preserved during lesson playback.

## 4. Unified Selection & Deletion Rules

All timeline entities share the centralized `useEditorStore` selection state using stable IDs:

- **Parent object / group**: `selectedObjectIds` — highlights the parent row, applies a subtle connected tint to child rows, highlights the lifetime bar, and selects the canvas object.
- **Child property track**: `selectedPropertyTrack` — highlights only that property row, its connecting lines, and its diamonds while keeping the parent object active.
- **Keyframes**: `selectedKeys` — supports single, Shift+multi-select, drag-to-move, copy/paste, and segment easing editing via the midpoint easing pill.
- **Animation preset**: `selectedActionId` — highlights only the preset row/bar and opens its contextual editor.
- **Interaction (activity or rule)**: `selectedActivityId` / `selectedRuleId` — highlights both the row and marker/clip, opens `ActivitySetup` or object interaction properties, and supports moving/trimming/deleting with dependent-rule cleanup.
- **Audio clip**: `selectedClipId` — highlights both the audio row and clip, opens `AudioProperties`, and supports moving, trimming, and deleting the clip instance without deleting the underlying library asset.

Both the toolbar Delete button and global `Delete`/`Backspace` shortcut invoke `deleteTimelineSelection` (`src/features/scene/timeline/timelineDelete.ts`), respecting locked layers and supporting full Undo/Redo.
