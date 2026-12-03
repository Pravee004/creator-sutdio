import React from 'react';
import type { ArtworkDocument, ArtworkNode, Paint } from '../../domain/models';
import { getCachedScopedSvgContent } from './poseArtworkResolver';

function resolvePaint(paint: Paint | undefined, id: string): string {
  if (!paint) return 'none';
  if (paint.kind === 'solid') return paint.color;
  return 'url(#' + id + ')';
}

function gradientDef(
  paint: Paint | undefined,
  id: string,
  x: number,
  y: number,
) {
  if (!paint || paint.kind === 'solid') return null;
  const stops = [...paint.stops]
    .sort((a, b) => a.offset - b.offset)
    .map((stop) => (
      <stop
        key={stop.id}
        offset={stop.offset}
        stopColor={stop.color}
        stopOpacity={stop.opacity}
      />
    ));
  const isObb = paint.units === 'objectBoundingBox';
  if (paint.kind === 'linearGradient')
    return (
      <linearGradient
        id={id}
        gradientUnits={isObb ? 'objectBoundingBox' : 'userSpaceOnUse'}
        x1={isObb ? paint.start.x : x + paint.start.x}
        y1={isObb ? paint.start.y : y + paint.start.y}
        x2={isObb ? paint.end.x : x + paint.end.x}
        y2={isObb ? paint.end.y : y + paint.end.y}
      >
        {stops}
      </linearGradient>
    );
  return (
    <radialGradient
      id={id}
      gradientUnits={isObb ? 'objectBoundingBox' : 'userSpaceOnUse'}
      cx={isObb ? paint.start.x : x + paint.start.x}
      cy={isObb ? paint.start.y : y + paint.start.y}
      r={Math.max(
        0.001,
        Math.hypot(paint.end.x - paint.start.x, paint.end.y - paint.start.y),
      )}
    >
      {stops}
    </radialGradient>
  );
}

export interface ArtworkSvgNodesProps {
  artwork: ArtworkDocument;
  onSelectNode?: (nodeId: ArtworkNode['id'], e: React.MouseEvent) => void;
  selectedNodeIds?: string[];
  editingNodeId?: string;
  onDoubleClickNode?: (nodeId: ArtworkNode['id'], e: React.MouseEvent) => void;
  renderEditingTextNode?: (
    node: Extract<ArtworkNode, { kind: 'text' }>,
    bounds: { x: number; y: number; width: number; height: number; color: string }
  ) => React.ReactNode;
  opacity?: number;
}

export const ArtworkSvgNodes: React.FC<ArtworkSvgNodesProps> = ({
  artwork,
  onSelectNode,
  selectedNodeIds = [],
  editingNodeId,
  onDoubleClickNode,
  renderEditingTextNode,
  opacity = 1,
}) => {
  const instanceId = React.useId();

  // Render lossless native sanitized SVG when unedited and not in Design node-selection mode
  if (artwork.sourceSvg && artwork.revision === 1 && !onSelectNode) {
    const scoped = getCachedScopedSvgContent(artwork, instanceId);
    if (scoped) {
      const transform =
        scoped.translateX !== 0 || scoped.translateY !== 0
          ? `translate(${scoped.translateX} ${scoped.translateY})`
          : undefined;
      return (
        <g
          key={`svg-${artwork.id}-${artwork.revision}-${instanceId}`}
          opacity={opacity}
          transform={transform}
          fill={scoped.rootFill}
          dangerouslySetInnerHTML={{ __html: scoped.innerHtml }}
        />
      );
    }
  }

  const renderNode = (nodeId: ArtworkNode['id'], depthOpacity = opacity): React.ReactNode => {
    const node = artwork.nodes[nodeId];
    if (!node || !node.visible) return null;

    const fillId = instanceId + '-fill-' + node.id;
    const strokeId = instanceId + '-stroke-' + node.id;
    const fillEntry = node.appearance.fills.find((f) => f.enabled);
    const fill = fillEntry ? resolvePaint(fillEntry.paint, fillId) : 'none';
    const fillOpacity = fillEntry ? fillEntry.paint.opacity : 1;

    const strokeEntry = node.appearance.strokes.find(
      (s) => s.enabled !== false,
    );
    const stroke = strokeEntry
      ? resolvePaint(strokeEntry.paint, strokeId)
      : 'none';
    const strokeWidth = strokeEntry ? strokeEntry.width : 0;

    const { x, y } = node.transform.position;
    const { width, height } = node.transform.size;
    const cx = x + width / 2;
    const cy = y + height / 2;
    const rot = node.transform.rotationDeg;
    const sx = (node.transform.flipX ? -1 : 1) * (node.transform.scale?.x ?? 1);
    const sy = (node.transform.flipY ? -1 : 1) * (node.transform.scale?.y ?? 1);

    const transformParts: string[] = [];
    if (node.svgTransform) transformParts.push(node.svgTransform);
    if (rot) transformParts.push(`rotate(${rot} ${cx} ${cy})`);
    if (sx !== 1 || sy !== 1)
      transformParts.push(
        `translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`,
      );
    const transform =
      transformParts.length > 0 ? transformParts.join(' ') : undefined;

    const isSelected = selectedNodeIds.includes(node.id);
    const handleMouseDown = onSelectNode
      ? (e: React.MouseEvent) => {
          e.stopPropagation();
          onSelectNode(node.id, e);
        }
      : undefined;

    if (node.kind === 'group') {
      return (
        <g
          key={node.id}
          transform={transform}
          opacity={node.appearance.opacity * depthOpacity}
          onMouseDown={handleMouseDown}
        >
          {node.childIds.map((cid) => renderNode(cid, 1))}
        </g>
      );
    }

    let shapeEl: React.ReactNode = null;
    if (node.kind === 'shape') {
      const g = node.geometry;
      if (g.kind === 'rectangle') {
        shapeEl = (
          <rect
            x={x}
            y={y}
            width={width}
            height={height}
            rx={g.radius}
            fill={fill}
            fillOpacity={fillOpacity}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
        );
      } else if (g.kind === 'ellipse') {
        shapeEl = (
          <ellipse
            cx={cx}
            cy={cy}
            rx={width / 2}
            ry={height / 2}
            fill={fill}
            fillOpacity={fillOpacity}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
        );
      } else if (g.kind === 'polygon') {
        const pts = g.points.map((p) => `${x + p.x},${y + p.y}`).join(' ');
        shapeEl = (
          <polygon
            points={pts}
            fill={fill}
            fillOpacity={fillOpacity}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      } else if (g.kind === 'star') {
        const pts: string[] = [];
        const spikes = Math.max(3, g.points);
        const outerR = Math.min(width, height) / 2;
        const innerR = outerR * g.innerRatio;
        for (let i = 0; i < spikes * 2; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = (Math.PI / spikes) * i - Math.PI / 2;
          pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
        }
        shapeEl = (
          <polygon
            points={pts.join(' ')}
            fill={fill}
            fillOpacity={fillOpacity}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      } else if (g.kind === 'line') {
        shapeEl = (
          <line
            x1={x + g.from.x}
            y1={y + g.from.y}
            x2={x + g.to.x}
            y2={y + g.to.y}
            stroke={stroke !== 'none' ? stroke : fill}
            strokeWidth={strokeWidth || 4}
            strokeLinecap="round"
          />
        );
      } else if (g.kind === 'path') {
        const d = g.segments
          .map((seg) => {
            const c = seg.command;
            if (c.kind === 'M') return `M ${x + c.to.x} ${y + c.to.y}`;
            if (c.kind === 'L') return `L ${x + c.to.x} ${y + c.to.y}`;
            if (c.kind === 'Q')
              return `Q ${x + c.control.x} ${y + c.control.y} ${x + c.to.x} ${y + c.to.y}`;
            if (c.kind === 'C')
              return `C ${x + c.control1.x} ${y + c.control1.y} ${x + c.control2.x} ${y + c.control2.y} ${x + c.to.x} ${y + c.to.y}`;
            return 'Z';
          })
          .join(' ');
        shapeEl = (
          <path
            d={d}
            fill={fill}
            fillOpacity={fillOpacity}
            fillRule={g.fillRule}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap={strokeEntry?.cap ?? 'round'}
            strokeLinejoin={strokeEntry?.join ?? 'round'}
          />
        );
      }
    } else if (node.kind === 'text') {
      if (editingNodeId === node.id && renderEditingTextNode) {
        shapeEl = renderEditingTextNode(node, { x, y, width, height, color: fill });
      } else {
        shapeEl = (
          <text
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={node.style.fontFamily}
            fontSize={node.style.fontSize}
            fontWeight={node.style.fontWeight}
            fontStyle={node.style.italic ? 'italic' : 'normal'}
            textDecoration={node.style.underline ? 'underline' : undefined}
            letterSpacing={node.style.letterSpacing || undefined}
            fill={fill}
          >
            {node.text.split('\n').map((line, index, lines) => (
              <tspan
                key={index}
                x={cx}
                dy={
                  index
                    ? node.style.fontSize * node.style.lineHeight
                    : (-(lines.length - 1) *
                        node.style.fontSize *
                        node.style.lineHeight) /
                      2
                }
              >
                {line || '\u00a0'}
              </tspan>
            ))}
          </text>
        );
      }
    }

    return (
      <g
        key={node.id}
        transform={transform}
        opacity={node.appearance.opacity * depthOpacity}
        strokeOpacity={strokeEntry?.paint.opacity}
        onMouseDown={handleMouseDown}
        onDoubleClick={onDoubleClickNode ? (e) => onDoubleClickNode(node.id, e) : undefined}
      >
        {((fillEntry?.paint.kind && fillEntry.paint.kind !== 'solid') ||
          (strokeEntry?.paint.kind && strokeEntry.paint.kind !== 'solid')) && (
          <defs>
            {gradientDef(fillEntry?.paint, fillId, x, y)}
            {gradientDef(strokeEntry?.paint, strokeId, x, y)}
          </defs>
        )}
        {shapeEl}
        {isSelected && (
          <rect
            x={x - 2}
            y={y - 2}
            width={width + 4}
            height={height + 4}
            fill="none"
            stroke="var(--cs-accent)"
            strokeWidth={2}
            strokeDasharray="4 3"
          />
        )}
      </g>
    );
  };

  return <g>{artwork.rootNodeIds.map((id) => renderNode(id, opacity))}</g>;
};

export interface ArtworkThumbnailProps {
  artwork?: ArtworkDocument;
  className?: string;
}

export const ArtworkThumbnail: React.FC<ArtworkThumbnailProps> = ({
  artwork,
  className,
}) => {
  if (!artwork) return <div className={className} />;
  return (
    <svg
      key={`thumb-${artwork.id}-${artwork.revision}`}
      className={className}
      width="100%"
      height="100%"
      viewBox={`0 0 ${artwork.artboard.width} ${artwork.artboard.height}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <ArtworkSvgNodes key={`${artwork.id}-${artwork.revision}`} artwork={artwork} />
    </svg>
  );
};
