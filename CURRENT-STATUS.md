# Canopy Studio — Current Status

**Last Updated:** 2026-12-02  
**Current Milestone:** Property Panel Redesign + Pose Keyframe Support (Completed)

## Implementation Status

- **Property Panel Redesign:** Completed in `ObjectInspector.tsx` with reusable primitives (`KeyframeButton`, `RatioLockButton`, `PropertyPopover`, enhanced `NumericScrubInput` & `PropertySection`), capability-based section visibility (`objectCapabilities.ts`), real `Transform.scale` support across `SceneCanvas.tsx` and `LessonPlayer.tsx`, and unified `Animations` + `Pose` sections.
- **Pose Keyframe Support:** Completed.
  - Added `discreteChannelValue` Hold/Step evaluation for `pose` `channelTracks` in `src/engines/actions.ts` with safe `defaultPoseId` fallback for missing poses.
  - Added `getPoseKeyframeContext`, `togglePoseKeyframe`, and `commitPoseSelection` in `src/features/scene/panels/keyframeAdapter.ts`.
  - Wired shared `KeyframeButton` to the `Pose` section header in `src/features/scene/panels/ObjectInspector.tsx` and filtered pose-keyframe backing actions out of the `Animations` preset list.
  - Added pose keyframe markers on timeline action clips in `src/features/scene/timeline/ObjectActionClip.tsx`.

## Modified Files

- `src/engines/actions.ts`
- `src/features/scene/panels/keyframeAdapter.ts`
- `src/features/scene/panels/ObjectInspector.tsx`
- `src/features/scene/timeline/ObjectActionClip.tsx`
- `src/features/scene/panels/__tests__/ObjectInspector.test.tsx`
- `05-FIGMA-STYLE-PROPERTY-PANEL.md`
- `CURRENT-STATUS.md`

## Verification

- `npm run typecheck` — Passed
- `npm run lint` — Passed
- `npm test` — Passed (5 test files, 25 tests)
- `npm run build` — Passed

## Known Engine Limitations / Pending

- **Auto-keyframe mode:** Not yet implemented globally in `editorStore`; `commitPoseSelection` and `commitOpacityValue` update an existing keyframe at the playhead when present, and otherwise edit authored base properties without silently inserting keys.
- **Channel keyframes for Transform/Geometry/Paint:** `x`, `y`, `scaleX`, `scaleY`, `rotation`, `width`, `height`, `cornerRadius`, `fill`, and `stroke` `channelTracks` are not yet evaluated in `src/engines/actions.ts`; their inline diamonds remain `unavailable` with explanatory tooltips.
- **Visual effects rendering:** `appearance.effects` is not yet rendered in `SceneObjectContent.tsx`; the `Effects` section displays a truthful empty state with `+` disabled.
