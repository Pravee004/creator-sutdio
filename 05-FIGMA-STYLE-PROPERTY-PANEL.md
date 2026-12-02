# 05 — Figma-Style Property Panel Redesign (Finalized Specification)

**Project:** Canopy Studio  
**Scope:** Property inspector UI, contextual controls, property editing, and keyframe integration  
**Stack:** React + TypeScript, reusable components, BEM CSS, external stylesheets only

## 1. Inspector Architecture & Section Order

The left-side Properties panel uses a compact, data-driven inspector (`ObjectInspector`) that resolves visible sections from actual object schema capabilities (`resolveObjectCapabilities`):

1. **Transform** (Position X/Y %, Scale X/Y % with link toggle, Rotation ° with reset + Flip H/V)
2. **Layout** (Dimensions W/H px with aspect-ratio lock + compact size presets popover)
3. **Appearance** (Initially Visible toggle, Opacity % with inline keyframe diamond, Corner radius px for rectangles)
4. **Typography** (Text content or data binding pill, font family, weight/size, line height/letter spacing, alignment + italic/underline)
5. **Fill** (Swatch, HEX, opacity %, visibility toggle, remove, and anchored color picker popover)
6. **Stroke** (Swatch, HEX, opacity %, visibility toggle, remove, weight, cap, and anchored color picker popover)
7. **Vector** (Node edit context only; omitted in Scene Object inspector)
8. **Effects** (Truthful empty state; `+` disabled until renderer supports effects)
9. **Animations** (Unified Motion, Appearance, and Character sequence assignments with `+` popover, enable toggle, click-to-edit, and remove)
10. **Pose** (Character pose thumbnail grid + shared header keyframe diamond)

## 2. Pose Keyframe Requirements (Finalized)

- **Header Keyframe Control:** One shared `KeyframeButton` diamond on the right side of the `Pose` section header (no per-thumbnail keyframe buttons).
- **States:**
  - `hollow`: Pose has no keyframe animation on the character.
  - `track`: Pose has keyframes, but none at the current playhead time.
  - `active`: A pose keyframe exists at the current playhead time.
  - `unavailable`: Playhead is outside the character's clip bounds.
- **Discrete Hold/Step Interpolation:**
  - Uses `AnimationChannel` (`property: 'pose'`) on a `changePose` action with `easingToNext: 'hold'` and `transition: { kind: 'instant' }`.
  - Evaluated by `discreteChannelValue` in `src/engines/actions.ts` with zero numerical interpolation or crossfade.
  - Stores stable `PoseId` values; missing/deleted poses safely fall back to the character asset's `defaultPoseId`.
- **Editing & Timeline Integration:**
  - Clicking the diamond adds/removes a pose keyframe at `playheadMs` (converted to clip-local time).
  - Selecting a pose thumbnail while a keyframe is active at the playhead updates that keyframe; otherwise updates `poseOverrideId`.
  - Pose keyframes are visualized on the character's action clip in `ObjectActionClip.tsx` and do not create duplicate entries in the `Animations` section or separate top-level tracks.
