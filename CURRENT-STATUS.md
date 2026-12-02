# Canopy Studio — Current Status

**Last Updated:** 2026-12-02  
**Current Milestone:** Phase 03 — Effects System (Completed)

## Implementation Status

- **Phase 01 — Property Panel Redesign & Pose Keyframes:** Completed.
- **Phase 02 — Unified Animations & Animation Styles:** Completed.
- **Phase 03 — Effects System (7 Effects):** Completed.
  - **Catalog (`src/engines/effectRegistry.ts`):** Exactly 7 effects (`Inner shadow`, `Drop shadow`, `Layer blur`, `Background blur`, `Noise`, `Texture`, `3D transform`), omitting Glass, Shader, and Perspective.
  - **Inspector UI (`src/features/scene/panels/EffectPickerPopover.tsx`, `EffectEditorPopover.tsx`, `ObjectInspector.tsx`):** Anchored picker with keyboard nav, multiple instances (including multiple shadows), singleton `3D transform`, Eye enable/disable, Minus atomic removal (`removeObjectEffect` command), and floating editors with interactive 3D orientation pad.
  - **Keyframes (`src/features/scene/panels/effectKeyframeAdapter.ts`, `src/engines/actions.ts`):** One common keyframe diamond per effect instance on the Effects list row (`effect:<effectId>` channel on `Action.channelTracks`). Captures full `effect.params` snapshots, interpolates numeric and RGBA color values smoothly, uses Hold/Step for discrete modes/toggles, and removes owned keyframes atomically with undo/redo.
  - **Floating Editors (`src/features/scene/panels/EffectEditorPopover.tsx`):** Compact editors with no per-property keyframe diamonds; edits update the active keyframe at the playhead when present, or base `params` otherwise.
  - **Rendering (`src/components/render/EffectRenderer.tsx`, `SceneCanvas.tsx`, `LessonPlayer.tsx`):** Shared SVG `<filter>` pipeline (Inner shadow, Drop shadow with spread/masking, Layer blur, deterministic seeded Noise, procedural Texture displacement) + 2.5D affine SVG matrix for `3D transform` + `backdrop-filter` `<foreignObject>` for `Background blur`.

## Modified / Added Files

- `src/domain/models.ts`
- `src/application/commands.ts`
- `src/application/projectStore.ts`
- `src/engines/effectRegistry.ts`
- `src/engines/actions.ts`
- `src/components/render/EffectRenderer.tsx` & `.scss`
- `src/features/scene/SceneCanvas.tsx`
- `src/features/player/LessonPlayer.tsx`
- `src/features/scene/panels/objectCapabilities.ts`
- `src/features/scene/panels/effectKeyframeAdapter.ts`
- `src/features/scene/panels/EffectPickerPopover.tsx`
- `src/features/scene/panels/EffectEditorPopover.tsx` & `.scss`
- `src/features/scene/panels/ObjectInspector.tsx`
- `src/engines/__tests__/effectsSystem.test.ts`
- `src/features/scene/panels/__tests__/ObjectInspector.test.tsx`

## Verification

- `npm run typecheck` — Passed
- `npm run lint` — Passed
- `npm test` — Passed (7 test files, 36/36 tests)
- `npm run build` — Passed

## Known Renderer / Engine Limitations

- **Progressive Blur (Layer & Background):** The UI preserves independent `Uniform` and `Progressive` (`Start` / `End`) parameters and keyframes, while the current SVG filter renderer averages `(start + end) / 2` for `stdDeviation` (a true spatially varying multi-band mask pass is pending).
- **Duo Noise:** `Duo` mode stores both colors independently; the current SVG `<feColorMatrix>` pass tints using the primary noise color.
- **Background Blur in Static SVG Export:** Live browser canvas and Lesson Player render `backdrop-filter` via `<foreignObject>`, which may not be preserved in static SVG-only exports.
- **Color Keyframing:** Alpha (`opacity`) keyframes are supported on shadows and Mono noise; RGB color interpolation keyframes and expandable per-effect timeline sub-tracks remain pending.
