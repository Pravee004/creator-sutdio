# 07 — Canopy Studio: Effects System (Revised Specification)

**Status:** Finalized implementation specification  
**Scope:** Existing React + TypeScript studio; Effects section, floating editors, and instance-level keyframing

## 1. Objective & Effect Catalog

Implement seven non-destructive effects in the Properties → Effects section:

1. `Inner shadow` — Shading inside the object silhouette
2. `Drop shadow` — Shadow outside the object silhouette (with `Show behind transparent areas`)
3. `Layer blur` — `Uniform` and `Progressive` blur over object content
4. `Background blur` — `Uniform` and `Progressive` blur of content behind the object
5. `Noise` — Deterministic seeded grain (`Mono`, `Duo`, `Multi`)
6. `Texture` — Procedural surface displacement (`Size X/Y`, `Radius`, `Clip to shape`)
7. `3D transform` — 2.5D `Rotation X/Y/Z`, `Depth`, and interactive orientation pad (singleton per object)

Glass, Shader, and Perspective are excluded.

## 2. Inspector UI & Common Keyframe Control

```text
Effects                                      [+]
[icon] Drop shadow                 [◇] [eye] [−]
[icon] Layer blur                  [◇] [eye] [−]
[icon] 3D transform                [◇] [eye] [−]
```

- **Common Keyframe Control:** Each effect instance row in the Effects list displays **one shared `KeyframeButton` diamond** beside the visibility (`Eye`) and remove (`Minus`) controls.
- **No Per-Property Diamonds:** Floating effect editors (`EffectEditorPopover`) remain compact and do **not** render individual keyframe diamond buttons beside property inputs.
- **Diamond States:**
  - Neutral outline (`hollow`): Effect instance has no keyframe track.
  - Accent outline (`track`): Effect instance has keyframes, but none at the current playhead.
  - Filled accent (`active`): Effect instance has a keyframe at the current playhead.
  - Unavailable (`unavailable`): Playhead is outside the object clip range.

## 3. Keyframe Behavior & Data Model

- **Shared Channel Storage:** Each effect instance maintains one independent `AnimationChannel` on `Action.channelTracks` using `property: \`effect:${effectId}\``.
- **Snapshot Capture:** Clicking the common keyframe diamond captures all property values (`effect.params`) of that effect instance at the current clip-local playhead time.
- **Editing at Keyframe:** Modifying any property in the floating editor while a keyframe is active at the playhead updates that keyframe snapshot; otherwise it updates the effect's base `params`.
- **Interpolation:**
  - Numeric properties (`offset.x/y`, `blur`, `spread`, `radius`, `start`, `end`, `size.x/y`, `density`, `opacity`, `rotationX/Y/Z`, `depth`) and `EffectRGBA` color channels (`r`, `g`, `b`, `a`) interpolate smoothly between keyframes using the channel easing.
  - Discrete properties (`mode`, `showBehindTransparentAreas`, `clipToShape`, `seed`) use **Hold/Step** interpolation.
- **Timeline Integration & Atomic Removal:** Effect keyframes appear as seekable keyframe markers on the object's timeline action clip (`ObjectActionClip`). Removing an effect (`removeObjectEffect`) atomically removes both the effect instance and its `effect:${effectId}` channel in one undoable transaction.
