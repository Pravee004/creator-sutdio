import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Blend,
  Maximize2,
  Move,
  Plus,
  RotateCw,
  Scaling,
  Search,
  Sparkles,
  Type,
  X,
} from 'lucide-react';
import type {
  CharacterAnimation,
  ProjectDocument,
  SceneId,
  SceneObject,
  StylePresetCategory,
} from '../../../domain/models';
import {
  ALL_ANIMATION_PRESETS,
  createDefaultStyleSpec,
  type PresetDefinition,
} from '../../../engines/animationRegistry';
import { evaluateSceneVisualState, solveCubicBezierEasing, type EvaluatedObjectState } from '../../../engines/actions';
import { evaluateStyleAnimation } from '../../../engines/styleEvaluator';
import { useEditorStore } from '../../../application/editorStore';
import './AnimationPickerPopover.scss';

export interface AnimationPickerPopoverProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  doc: ProjectDocument;
  sceneId: SceneId;
  object: SceneObject;
  charAnims: CharacterAnimation[];
  onClose: () => void;
  onSelectPreset: (preset: PresetDefinition) => void;
  onAssignCharacterAnim: (anim: CharacterAnimation) => void;
  onCreatePoseSequence: () => void;
}

const CATEGORY_ORDER: { id: StylePresetCategory; label: string }[] = [
  { id: 'basic', label: 'Basic' },
  { id: 'enter', label: 'Enter' },
  { id: 'cycle', label: 'Cycle' },
  { id: 'exit', label: 'Exit' },
  { id: 'text-enter', label: 'Text enter' },
  { id: 'text-exit', label: 'Text exit' },
];

function getPresetIcon(preset: PresetDefinition) {
  if (preset.id === 'basic.position') return Move;
  if (preset.id === 'basic.scale') return Scaling;
  if (preset.id === 'basic.rotation') return RotateCw;
  if (preset.id === 'basic.size') return Maximize2;
  if (preset.id === 'basic.opacity') return Blend;
  if (preset.target === 'text') return Type;
  return Sparkles;
}

export const AnimationPickerPopover: React.FC<AnimationPickerPopoverProps> = ({
  open,
  anchorEl,
  doc,
  sceneId,
  object,
  charAnims,
  onClose,
  onSelectPreset,
  onAssignCharacterAnim,
  onCreatePoseSequence,
}) => {
  const playheadMs = useEditorStore((s) => s.playheadMs);
  const setHoverPreview = useEditorStore((s) => s.setHoverPreview);

  const popoverRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 12, left: 332 });
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | StylePresetCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  // Cancellation token & timers for live canvas hover preview
  const previewTokenRef = useRef(0);
  const dwellTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const isText = object.kind === 'text';

  const visibleCategories = useMemo(
    () => CATEGORY_ORDER.filter((c) => isText || (c.id !== 'text-enter' && c.id !== 'text-exit')),
    [isText]
  );

  const filteredPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ANIMATION_PRESETS.filter((p) => {
      if (!isText && p.target === 'text') return false;
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (q && !p.label.toLowerCase().includes(q) && !p.category.includes(q)) return false;
      return true;
    });
  }, [isText, categoryFilter, query]);

  const groupedPresets = useMemo(() => {
    const groups: { category: StylePresetCategory; label: string; items: PresetDefinition[] }[] = [];
    for (const cat of visibleCategories) {
      const items = filteredPresets.filter((p) => p.category === cat.id);
      if (items.length > 0) groups.push({ category: cat.id, label: cat.label, items });
    }
    return groups;
  }, [visibleCategories, filteredPresets]);

  const stopHoverPreview = () => {
    previewTokenRef.current += 1;
    if (dwellTimerRef.current !== null) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHoverPreview(null);
  };

  const startHoverPreview = (preset: PresetDefinition) => {
    stopHoverPreview();
    const token = previewTokenRef.current;

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    dwellTimerRef.current = window.setTimeout(() => {
      if (previewTokenRef.current !== token) return;
      const snapshot = evaluateSceneVisualState(doc, sceneId, playheadMs)[object.id];
      if (!snapshot) return;

      const spec = createDefaultStyleSpec(preset, object, 1337);
      const durationMs = Math.max(150, preset.defaultDurationMs);
      const textContent = object.kind === 'text' ? object.text : undefined;
      const fontSize = object.kind === 'text' ? object.style.fontSize : 24;

      if (reducedMotion) {
        const previewState: EvaluatedObjectState = structuredClone(snapshot);
        evaluateStyleAnimation(
          previewState,
          object.transform,
          object.opacity,
          spec,
          0.5,
          preset.defaultEasing,
          solveCubicBezierEasing,
          textContent,
          fontSize
        );
        setHoverPreview({ objectId: object.id, evaluated: previewState });
        return;
      }

      const startAt = performance.now();
      const gapMs = preset.category === 'cycle' ? 0 : 280;

      const tick = (now: number) => {
        if (previewTokenRef.current !== token) return;
        const elapsed = now - startAt;
        const cycleLen = durationMs + gapMs;
        const inCycle = elapsed % cycleLen;
        const progress = Math.min(1, inCycle / durationMs);

        const previewState: EvaluatedObjectState = structuredClone(snapshot);
        evaluateStyleAnimation(
          previewState,
          object.transform,
          object.opacity,
          spec,
          progress,
          preset.defaultEasing,
          solveCubicBezierEasing,
          textContent,
          fontSize
        );
        setHoverPreview({ objectId: object.id, evaluated: previewState });
        rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);
    }, 120);
  };

  useLayoutEffect(() => {
    if (!open || !anchorEl) return;
    const updatePosition = () => {
      const rect = anchorEl.getBoundingClientRect();
      const popW = 264;
      const popH = popoverRef.current?.getBoundingClientRect().height ?? 420;
      const margin = 8;

      let left = rect.right + margin;
      if (left + popW > window.innerWidth - margin) {
        left = Math.max(margin, rect.left - popW - margin);
      }
      let top = rect.top;
      if (top + popH > window.innerHeight - margin) {
        top = Math.max(margin, window.innerHeight - popH - margin);
      }
      setCoords({ top, left });
    };
    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [open, anchorEl]);

  useEffect(() => {
    if (!open) {
      stopHoverPreview();
      return;
    }
    setQuery('');
    setCategoryFilter('all');
    setActiveIndex(0);
    window.setTimeout(() => searchInputRef.current?.focus(), 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        stopHoverPreview();
        onClose();
        anchorEl?.focus();
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (popoverRef.current?.contains(target)) return;
      if (anchorEl?.contains(target)) return;
      stopHoverPreview();
      onClose();
    };
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('pointerdown', handlePointerDown, true);
    return () => {
      stopHoverPreview();
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('pointerdown', handlePointerDown, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, object.id, sceneId]);

  if (!open || !anchorEl) return null;

  return createPortal(
    <div
      ref={popoverRef}
      className="anim-picker"
      role="dialog"
      aria-label="Add animation"
      style={{ top: `${coords.top}px`, left: `${coords.left}px` }}
      onKeyDown={(e) => {
        if (filteredPresets.length === 0) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = (activeIndex + 1) % filteredPresets.length;
          setActiveIndex(next);
          startHoverPreview(filteredPresets[next]!);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const next = (activeIndex - 1 + filteredPresets.length) % filteredPresets.length;
          setActiveIndex(next);
          startHoverPreview(filteredPresets[next]!);
        } else if (e.key === 'Enter' && document.activeElement !== searchInputRef.current) {
          const chosen = filteredPresets[activeIndex];
          if (chosen) {
            e.preventDefault();
            stopHoverPreview();
            onSelectPreset(chosen);
          }
        }
      }}
    >
      <div className="anim-picker__header">
        <span className="anim-picker__title">Animations</span>
        <button
          type="button"
          className="anim-picker__close"
          aria-label="Close animation picker"
          onClick={() => {
            stopHoverPreview();
            onClose();
            anchorEl.focus();
          }}
        >
          <X size={13} />
        </button>
      </div>

      <div className="anim-picker__search-wrap">
        <Search size={13} className="anim-picker__search-icon" />
        <input
          ref={searchInputRef}
          type="text"
          className="anim-picker__search"
          aria-label="Filter animations"
          placeholder="Search animations…"
          value={query}
          onChange={(e) => {
            stopHoverPreview();
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
        />
      </div>

      <div className="anim-picker__filters" role="tablist" aria-label="Animation categories">
        <button
          type="button"
          role="tab"
          aria-selected={categoryFilter === 'all'}
          className={`anim-picker__filter ${categoryFilter === 'all' ? 'anim-picker__filter--active' : ''}`}
          onClick={() => {
            stopHoverPreview();
            setCategoryFilter('all');
          }}
        >
          All
        </button>
        {visibleCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={categoryFilter === cat.id}
            className={`anim-picker__filter ${categoryFilter === cat.id ? 'anim-picker__filter--active' : ''}`}
            onClick={() => {
              stopHoverPreview();
              setCategoryFilter(cat.id);
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div
        className="anim-picker__list"
        onScroll={stopHoverPreview}
        onPointerLeave={stopHoverPreview}
      >
        {groupedPresets.length === 0 ? (
          <div className="anim-picker__empty">No matching animations</div>
        ) : (
          groupedPresets.map((group) => (
            <div key={group.category} className="anim-picker__group">
              <div className="anim-picker__group-title">{group.label}</div>
              {group.items.map((preset) => {
                const Icon = getPresetIcon(preset);
                const flatIndex = filteredPresets.indexOf(preset);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    className={`anim-picker__row ${flatIndex === activeIndex ? 'anim-picker__row--active' : ''}`}
                    onPointerEnter={() => {
                      setActiveIndex(flatIndex);
                      startHoverPreview(preset);
                    }}
                    onFocus={() => {
                      setActiveIndex(flatIndex);
                      startHoverPreview(preset);
                    }}
                    onClick={() => {
                      stopHoverPreview();
                      onSelectPreset(preset);
                    }}
                  >
                    <Icon size={14} className="anim-picker__row-icon" />
                    <span className="anim-picker__row-label">{preset.label}</span>
                    {preset.speed && (
                      <span className="anim-picker__row-speed">
                        {preset.speed.charAt(0).toUpperCase() + preset.speed.slice(1)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))
        )}

        {(object.kind === 'character' || object.kind === 'artwork' || object.kind === 'image') && (
          <div className="anim-picker__group">
            <div className="anim-picker__group-title">Character Sequences</div>
            {charAnims.map((anim) => (
              <button
                key={anim.id}
                type="button"
                className="anim-picker__row"
                onClick={() => {
                  stopHoverPreview();
                  onAssignCharacterAnim(anim);
                }}
              >
                <Plus size={14} className="anim-picker__row-icon" />
                <span className="anim-picker__row-label">{anim.name}</span>
                <span className="anim-picker__row-speed">Sequence</span>
              </button>
            ))}
            <button
              type="button"
              className="anim-picker__row"
              onClick={() => {
                stopHoverPreview();
                onCreatePoseSequence();
              }}
            >
              <Plus size={14} className="anim-picker__row-icon" />
              <span className="anim-picker__row-label">Create Pose Sequence…</span>
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
