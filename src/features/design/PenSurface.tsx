import { pathData } from '../../domain/pathGeometry';
import { useRef, useState } from 'react';
import type { PathCommand, Point } from '../../domain/models';
import { createId } from '../../domain/ids';
import {
  createNewArtworkNode,
  useDesignDraftStore,
} from '../../application/designDraftStore';

interface Anchor {
  point: Point;
  tangent: Point;
}
const offset = (a: Point, b: Point, factor = 1) => ({
  x: a.x + factor * b.x,
  y: a.y + factor * b.y,
});
function edge(a: Anchor, b: Anchor): PathCommand {
  if (!a.tangent.x && !a.tangent.y && !b.tangent.x && !b.tangent.y)
    return { kind: 'L', to: b.point };
  return {
    kind: 'C',
    control1: offset(a.point, a.tangent),
    control2: offset(b.point, b.tangent, -1),
    to: b.point,
  };
}
export function PenSurface() {
  const draft = useDesignDraftStore();
  const [anchors, setAnchors] = useState<Anchor[]>([]);
  const [hover, setHover] = useState<Point | null>(null);
  const dragging = useRef<number | null>(null);
  const art = draft.artwork;
  if (!art) return null;
  const commands = (points: Anchor[]): PathCommand[] =>
    points.map((a, i) =>
      i ? edge(points[i - 1]!, a) : { kind: 'M', to: a.point },
    );
  function finish(closed: boolean) {
    if (anchors.length < (closed ? 3 : 2)) return;
    const bounds = anchors.flatMap((a) => [
      a.point,
      offset(a.point, a.tangent),
      offset(a.point, a.tangent, -1),
    ]);
    const x = Math.min(...bounds.map((p) => p.x)),
      y = Math.min(...bounds.map((p) => p.y));
    const w = Math.max(...bounds.map((p) => p.x)) - x,
      h = Math.max(...bounds.map((p) => p.y)) - y;
    const local = anchors.map((a) => ({
      ...a,
      point: { x: a.point.x - x, y: a.point.y - y },
    }));
    const segments = commands(local);
    if (closed)
      segments.push(edge(local[local.length - 1]!, local[0]!), { kind: 'Z' });
    const base = createNewArtworkNode(
      'rectangle',
      x,
      y,
      Math.max(1, w),
      Math.max(1, h),
      draft.fillColor,
      draft.strokeColor,
      Math.max(1, draft.strokeWidth),
    );
    const node = {
      ...base,
      kind: 'shape' as const,
      name: closed ? 'Closed path' : 'Open path',
      appearance: {
        ...base.appearance,
        fills: closed ? base.appearance.fills : [],
      },
      geometry: {
        kind: 'path' as const,
        fillRule: 'nonzero' as const,
        segments: segments.map((command) => ({
          id: createId('segment'),
          command,
        })),
      },
    };
    draft.mutateArtwork((a) => ({
      ...a,
      rootNodeIds: [...a.rootNodeIds, node.id],
      nodes: { ...a.nodes, [node.id]: node },
    }));
    draft.selectNodes([node.id]);
    draft.setActiveTool('select');
    draft.setActivePanel('properties');
  }
  function point(e: React.PointerEvent<SVGGElement>) {
    const matrix = e.currentTarget.getScreenCTM();
    if (!matrix) return { x: 0, y: 0 };
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );
    return { x: p.x, y: p.y };
  }
  return (
    <g
      className="cs-pen-surface"
      tabIndex={0}
      role="group"
      aria-label="Pen artboard"
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          finish(false);
        }
        if (e.key === 'Escape') {
          setAnchors([]);
          setHover(null);
          draft.setActiveTool('select');
        }
        if (e.key === 'Backspace' || e.key === 'Delete') {
          e.stopPropagation();
          e.preventDefault();
          setAnchors((a) => a.slice(0, -1));
        }
      }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        e.currentTarget.focus();
        if (
          (e.target as Element).getAttribute('data-close') === 'true' &&
          anchors.length >= 3
        ) {
          finish(true);
          return;
        }
        const pt = point(e);
        dragging.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        setHover(null);
        setAnchors((a) => [...a, { point: pt, tangent: { x: 0, y: 0 } }]);
      }}
      onPointerMove={(e) => {
        const pt = point(e);
        if (dragging.current !== e.pointerId) {
          setHover(pt);
          return;
        }
        setAnchors((a) =>
          a.map((anchor, i) =>
            i === a.length - 1
              ? { ...anchor, tangent: offset(pt, anchor.point, -1) }
              : anchor,
          ),
        );
      }}
      onPointerUp={(e) => {
        e.stopPropagation();
        dragging.current = null;
      }}
      onPointerCancel={() => {
        dragging.current = null;
        setAnchors((a) => a.slice(0, -1));
      }}
    >
      <rect
        width={art.artboard.width}
        height={art.artboard.height}
        fill="transparent"
      />
      <path className="cs-pen-surface__path" d={pathData(commands(anchors))} />
      {hover && anchors.length > 0 && (
        <path
          className="cs-pen-surface__next"
          d={pathData([
            { kind: 'M', to: anchors[anchors.length - 1]!.point },
            edge(anchors[anchors.length - 1]!, {
              point: hover,
              tangent: { x: 0, y: 0 },
            }),
          ])}
        />
      )}
      {anchors.map(({ point: p, tangent: t }, i) => (
        <g key={i}>
          {(t.x !== 0 || t.y !== 0) && (
            <line
              className="cs-pen-surface__handle"
              x1={p.x - t.x}
              y1={p.y - t.y}
              x2={p.x + t.x}
              y2={p.y + t.y}
            />
          )}
          <circle
            data-close={i === 0}
            cx={p.x}
            cy={p.y}
            r={i === 0 ? 5 : 3}
            className="cs-pen-surface__anchor"
          />
        </g>
      ))}
    </g>
  );
}
