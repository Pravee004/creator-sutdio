# Canopy Studio — Current Status

**Last Updated:** 2026-12-02  
**Current Milestone:** Phase 02 — Figma-style Animation Styles (Completed)

## Implementation Status

- **Phase 01 — Property Panel Redesign & Pose Keyframes:** Completed.
- **Phase 02 — Unified Animations & Animation Styles:** Completed.
  - **Registry (`src/engines/animationRegistry.ts`):** 111 unique presets registered across all 6 categories (`5` Basic, `12` Enter, `12` Cycle, `12` Exit, `35` Text enter, `35` Text exit).
  - **Deterministic Evaluator (`src/engines/styleEvaluator.ts` & `src/engines/actions.ts`):** Evaluates all Basic (`in`/`out`/`custom`), Enter (with pre-start hold), Cycle (with repeat count), Exit (with post-end hold), and Text Enter/Exit unit animations (`Intl.Segmenter` grapheme/word/line segmentation + seeded PRNG) in both `SceneCanvas` and `LessonPlayer`.
  - **Searchable Picker & Live Hover Preview (`src/features/scene/panels/AnimationPickerPopover.tsx`):** Replaced the old Motion/Appearance grid in `ObjectInspector` with a single searchable, category-filtered floating menu. Hovering/focusing any preset runs a `requestAnimationFrame` preview on the selected canvas object via `editorStore.hoverPreview` without mutating project state or history.
  - **Contextual Floating Editors (`src/features/scene/panels/StyleEditorPopover.tsx`):** Contextual editors for all 5 Basic channels (`Position`, `Scale`, `Rotation`, `Size`, `Opacity`), compound presets, and text unit controls (`Animate by`, `Order`, `Stagger`), with timeline-synchronized read-only timing summary (no duplicate editable delay/duration fields).
  - **Backwards Compatibility:** Existing `motion`, `appearance`, `character`, pose keyframes, and opacity keyframes remain functional; `ActionShelf.tsx` / `addObjectAction.ts` are retained only for `StudioSearch.tsx` and legacy action editing.

## Dependency & License Decision

- **No new external animation packages added.** The existing deterministic `actions.ts` + `Intl.Segmenter` + `requestAnimationFrame` hover preview architecture satisfies all 111 presets, seeking, undo/redo, and `LessonPlayer` parity with zero bundle bloat or license risk.

## Modified / Added Files

- `src/domain/models.ts`
- `src/application/editorStore.ts`
- `src/application/projectStore.ts`
- `src/engines/animationRegistry.ts`
- `src/engines/styleEvaluator.ts`
- `src/engines/actions.ts`
- `src/components/render/SceneObjectContent.tsx`
- `src/features/scene/SceneCanvas.tsx`
- `src/features/scene/panels/AnimationPickerPopover.tsx` & `.scss`
- `src/features/scene/panels/StyleEditorPopover.tsx` & `.scss`
- `src/features/scene/panels/ObjectInspector.tsx`
- `src/features/scene/panels/ActionShelf.tsx`
- `src/engines/__tests__/animationStyles.test.ts`
- `src/features/scene/panels/__tests__/ObjectInspector.test.tsx`

## Verification

- `npm run typecheck` — Passed
- `npm run lint` — Passed
- `npm test` — Passed (6 test files, 31/31 tests)
- `npm run build` — Passed

## Pending / Next Recommended Task

- **Custom Easing Curve & Spring Editor:** Advanced bézier/spring curve editing inside `StyleEditorPopover` is deferred to the next phase.
- **Blur / Per-Unit Baseline Metrics:** `Focus` / `Soft focus` text presets currently animate scale + opacity (CSS/SVG filter blur is deferred); text unit x-advance uses approximate font-size metrics rather than `getComputedTextLength()`.
- **Auto-keyframe mode:** Not yet implemented globally in `editorStore`.
