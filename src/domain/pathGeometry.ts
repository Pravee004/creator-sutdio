import type { ArtworkNode, PathCommand, PathSegment, Point } from './models';

export function mapCommand(
  c: PathCommand,
  fn: (point: Point) => Point,
): PathCommand {
  switch (c.kind) {
    case 'Z':
      return c;
    case 'C':
      return {
        ...c,
        to: fn(c.to),
        control1: fn(c.control1),
        control2: fn(c.control2),
      };
    case 'Q':
      return { ...c, to: fn(c.to), control: fn(c.control) };
    default:
      return { ...c, to: fn(c.to) };
  }
}

export function resizeArtworkNode(
  node: ArtworkNode,
  size: { width: number; height: number },
): ArtworkNode {
  const transform = { ...node.transform, size };
  if (node.kind !== 'shape') return { ...node, transform };
  const scale = (p: Point) => ({
    x: (p.x * size.width) / node.transform.size.width,
    y: (p.y * size.height) / node.transform.size.height,
  });
  const g = node.geometry;
  if (g.kind === 'path')
    return {
      ...node,
      transform,
      geometry: {
        ...g,
        segments: g.segments.map((s) => ({
          ...s,
          command: mapCommand(s.command, scale),
        })),
      },
    };
  if (g.kind === 'polygon')
    return {
      ...node,
      transform,
      geometry: { ...g, points: g.points.map(scale) },
    };
  if (g.kind === 'line')
    return {
      ...node,
      transform,
      geometry: { ...g, from: scale(g.from), to: scale(g.to) },
    };
  return { ...node, transform };
}

export function fitEditedPath(
  node: Extract<ArtworkNode, { kind: 'shape' }>,
  segments: PathSegment[],
): ArtworkNode {
  if (node.geometry.kind !== 'path') return node;
  let left = Infinity,
    top = Infinity,
    right = -Infinity,
    bottom = -Infinity;
  for (const segment of segments)
    mapCommand(segment.command, (p) => {
      left = Math.min(left, p.x);
      top = Math.min(top, p.y);
      right = Math.max(right, p.x);
      bottom = Math.max(bottom, p.y);
      return p;
    });
  if (!Number.isFinite(left)) return node;
  const size = {
    width: Math.max(1, right - left),
    height: Math.max(1, bottom - top),
  };
  const t = node.transform,
    dx = (left + (size.width - t.size.width) / 2) * (t.flipX ? -1 : 1),
    dy = (top + (size.height - t.size.height) / 2) * (t.flipY ? -1 : 1);
  const theta = (t.rotationDeg * Math.PI) / 180;
  const position = {
    x:
      t.position.x +
      (t.size.width - size.width) / 2 +
      dx * Math.cos(theta) -
      dy * Math.sin(theta),
    y:
      t.position.y +
      (t.size.height - size.height) / 2 +
      dx * Math.sin(theta) +
      dy * Math.cos(theta),
  };
  return {
    ...node,
    transform: { ...t, size, position },
    geometry: {
      ...node.geometry,
      segments: segments.map((s) => ({
        ...s,
        command: mapCommand(s.command, (p) => ({
          x: p.x - left,
          y: p.y - top,
        })),
      })),
    },
  };
}

export function pathData(commands: PathCommand[]) {
  return commands
    .map((c) => {
      switch (c.kind) {
        case 'Z':
          return 'Z';
        case 'C':
          return `C ${c.control1.x} ${c.control1.y} ${c.control2.x} ${c.control2.y} ${c.to.x} ${c.to.y}`;
        case 'Q':
          return `Q ${c.control.x} ${c.control.y} ${c.to.x} ${c.to.y}`;
        default:
          return `${c.kind} ${c.to.x} ${c.to.y}`;
      }
    })
    .join(' ');
}
