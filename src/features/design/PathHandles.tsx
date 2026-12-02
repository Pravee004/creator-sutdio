import { useRef, useEffect } from 'react';
import type { ArtworkNode, PathSegment, Point } from '../../domain/models';
import { fitEditedPath } from '../../domain/pathGeometry';

type Handle = 'to' | 'control' | 'control1' | 'control2';
type Shape = Extract<ArtworkNode, { kind: 'shape' }>;
export function PathHandles({
  node,
  preview,
  commit,
}: {
  node: Shape;
  preview: (node: Shape | null) => void;
  commit: (node: ArtworkNode) => void;
}) {
  if (node.geometry.kind !== 'path') return null;
  const { position: p, size, rotationDeg, flipX, flipY } = node.transform;
  const cx = size.width / 2,
    cy = size.height / 2;
  const segments = node.geometry.segments;
  return (
    <EditablePathHandles
      segments={segments}
      transform={`translate(${p.x} ${p.y}) rotate(${rotationDeg} ${cx} ${cy}) translate(${cx} ${cy}) scale(${flipX ? -1 : 1} ${flipY ? -1 : 1}) translate(${-cx} ${-cy})`}
      preview={(next) =>
        preview(
          next && node.geometry.kind === 'path'
            ? { ...node, geometry: { ...node.geometry, segments: next } }
            : null,
        )
      }
      commit={(next) => commit(fitEditedPath(node, next))}
    />
  );
}

export function EditablePathHandles({
  segments,
  transform,
  preview,
  commit,
  radius = 4,
}: {
  segments: PathSegment[];
  transform: string;
  radius?: number;
  preview: (segments: PathSegment[] | null) => void;
  commit: (segments: PathSegment[]) => void;
}) {
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => () => cleanup.current?.(), []);
  function edit(index: number, key: Handle, pt: Point): PathSegment[] {
    const path = segments;
    const first = path[0]?.command;
    const last = path[path.length - 2]?.command;
    const joined =
      path.at(-1)?.command.kind === 'Z' &&
      first?.kind === 'M' &&
      last &&
      last.kind !== 'Z' &&
      last.to.x === first.to.x &&
      last.to.y === first.to.y;
    return path.map((s, i) => {
      if (s.command.kind === 'Z') return s;
      if (
        i === index ||
        (joined &&
          key === 'to' &&
          ((i === 0 && index === path.length - 2) ||
            (index === 0 && i === path.length - 2)))
      )
        return { ...s, command: { ...s.command, [key]: pt } };
      return s;
    });
  }
  const handle = (pt: Point, index: number, key: Handle) => (
    <circle
      key={key}
      className={
        key === 'to' ? 'cs-path-handles__anchor' : 'cs-path-handles__control'
      }
      cx={pt.x}
      cy={pt.y}
      r={key === 'to' ? radius : radius * 0.8}
      data-index={index}
      data-handle={key}
      tabIndex={0} role="button" aria-label={`Path ${key === 'to' ? 'anchor' : 'handle'} ${index+1} ${key}`}
      onKeyDown={event=>{
        const step=event.shiftKey?10:1;
        const delta: Record<string, Point>={ArrowLeft:{x:-step,y:0},ArrowRight:{x:step,y:0},ArrowUp:{x:0,y:-step},ArrowDown:{x:0,y:step}};
        const change=delta[event.key];if(!change)return;
        event.preventDefault();event.stopPropagation();
        commit(edit(index,key,{x:pt.x+change.x,y:pt.y+change.y}));
      }}
    />
  );
  return (
    <g
      className="cs-path-handles"
      transform={transform}
      onPointerDown={(e) => {
        const hit = e.target as SVGElement;
        if (!hit.dataset.handle || e.button !== 0) return;
        const matrix = e.currentTarget.getScreenCTM()?.inverse();
        if (!matrix) return;
        e.preventDefault();
        e.stopPropagation();
        cleanup.current?.();
        const index = Number(hit.dataset.index),
          key = hit.dataset.handle as Handle,
          pid = e.pointerId;
        const point = (event: PointerEvent) =>
          new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix);
        function move(event: PointerEvent) {
          if (event.pointerId !== pid) return;
          preview(edit(index, key, point(event)));
        }
        function up(event: PointerEvent) {
          if (event.pointerId !== pid) return;
          const changed = edit(index, key, point(event));
          if (JSON.stringify(segments) !== JSON.stringify(changed))
            commit(changed);
          cancel();
        }
        function cancel() {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
          window.removeEventListener('pointercancel', cancel);
          window.removeEventListener('blur', cancel);
          cleanup.current = null;
          preview(null);
        }
        cleanup.current = cancel;
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', cancel);
        window.addEventListener('blur', cancel);
      }}
    >
      {segments.map(({ command: c, id }, i) => {
        if (c.kind === 'Z') return null;
        const prev = segments[i - 1]?.command;
        return (
          <g key={id}>
            {c.kind === 'C' && prev && prev.kind !== 'Z' && (
              <>
                <line
                  x1={prev.to.x}
                  y1={prev.to.y}
                  x2={c.control1.x}
                  y2={c.control1.y}
                />
                {handle(c.control1, i, 'control1')}
              </>
            )}
            {c.kind === 'C' && (
              <>
                <line
                  x1={c.to.x}
                  y1={c.to.y}
                  x2={c.control2.x}
                  y2={c.control2.y}
                />
                {handle(c.control2, i, 'control2')}
              </>
            )}
            {c.kind === 'Q' && (
              <>
                <line
                  x1={c.to.x}
                  y1={c.to.y}
                  x2={c.control.x}
                  y2={c.control.y}
                />
                {handle(c.control, i, 'control')}
              </>
            )}
            {handle(c.to, i, 'to')}
          </g>
        );
      })}
    </g>
  );
}
