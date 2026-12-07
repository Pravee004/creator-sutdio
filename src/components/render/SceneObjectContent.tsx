import React from 'react';
import type {
  ProjectDocument,
  SceneObject,
  Transform,
  RuntimeSession,
} from '../../domain/models';
import type { EvaluatedObjectState } from '../../engines/actions';
import { formatDisplayValue, readValueRef } from '../../engines/data';
import { resolveButtonVisualStyle } from '../../domain/buttonStyles';
import { ArtworkSvgNodes } from './ArtworkRenderer';
import { useMediaSource } from './useMediaSource';
import { resolveActivePoseId, resolvePoseArtwork } from './poseArtworkResolver';
import { useEditorStore } from '../../application/editorStore';

interface ObjectLayerProps {
  doc: ProjectDocument;
  obj: SceneObject;
  ev?: EvaluatedObjectState;
  transform: Transform;
  session?: RuntimeSession;
}

export function SceneObjectContent(props:ObjectLayerProps) {
  const {ev}=props;
  const blend=ev?.appearanceBlend;
  if(!ev || !blend)return <ObjectLayer {...props}/>;
  const previous=blend.kind==='pose'?{...ev,poseId:blend.from}:{...ev,overrideAssetId:blend.from};
  return <g data-transition="crossfade">
    <g opacity={1-blend.progress}><ObjectLayer {...props} ev={previous}/></g>
    <g opacity={blend.progress}><ObjectLayer {...props}/></g>
  </g>;
}

function ObjectLayer({doc,obj,ev,transform,session}:ObjectLayerProps) {
  const manualPoseInspection = useEditorStore((s) =>
    s.manualPoseInspection?.objectId === obj.id ? s.manualPoseInspection : null
  );
  const ownerAsset =
    obj.kind === 'character' || obj.kind === 'artwork' || obj.kind === 'image'
      ? doc.assets[ev?.overrideAssetId ?? obj.assetId]
      : undefined;
  const poseId = resolveActivePoseId(doc, obj, ev, manualPoseInspection);
  const pose = poseId ? doc.poses[poseId] : undefined;
  const resolved =
    obj.kind === 'character' || obj.kind === 'artwork' || obj.kind === 'image'
      ? resolvePoseArtwork(doc, ownerAsset, pose)
      : undefined;
  const poseImageBlobId = resolved?.kind === 'image' ? resolved.source.blobId : undefined;
  const mediaUrl = useMediaSource(poseImageBlobId);
  const { x, y } = transform.position;
  const { width, height } = transform.size;
  const cx = x + width / 2;
  const cy = y + height / 2;
  let content: React.ReactNode = null;

  if (obj.kind === 'character' || obj.kind === 'artwork' || obj.kind === 'image') {
    const reg = pose?.registration ?? { x: 0.5, y: 1 };
    const off = pose?.offset ?? { x: 0, y: 0 };
    const sc = pose?.scale ?? 1;
    const rx = x + width * reg.x;
    const ry = y + height * reg.y;
    const poseTransform =
      off.x !== 0 || off.y !== 0 || sc !== 1
        ? `translate(${off.x} ${off.y}) translate(${rx} ${ry}) scale(${sc}) translate(${-rx} ${-ry})`
        : undefined;
    const par = reg.y >= 0.85 ? 'xMidYMax meet' : reg.y <= 0.15 ? 'xMidYMin meet' : 'xMidYMid meet';

    if (resolved?.kind === 'artwork') {
      const poseArtwork = resolved.artwork;
      content = (
        <g transform={poseTransform}>
          <svg
            key={`${poseArtwork.id}:${poseArtwork.revision}:${poseId ?? 'default'}`}
            aria-label={pose ? `${obj.name} · ${pose.name}` : obj.name}
            x={x}
            y={y}
            width={width}
            height={height}
            viewBox={`0 0 ${poseArtwork.artboard.width} ${poseArtwork.artboard.height}`}
            preserveAspectRatio={par}
          >
            <ArtworkSvgNodes key={`${poseArtwork.id}:${poseArtwork.revision}`} artwork={poseArtwork} />
          </svg>
        </g>
      );
    } else if (resolved?.kind === 'image' && mediaUrl) {
      const imgPar =
        obj.kind === 'image' && obj.fit === 'stretch'
          ? 'none'
          : obj.kind === 'image' && obj.fit === 'fill'
            ? 'xMidYMid slice'
            : pose
              ? par
              : 'xMidYMid meet';
      content = (
        <g transform={poseTransform}>
          <image
            key={resolved.source.blobId}
            href={mediaUrl}
            x={x}
            y={y}
            width={width}
            height={height}
            preserveAspectRatio={imgPar}
          />
        </g>
      );
    }
  } else if (obj.kind === 'shape') {
    const firstFill = obj.appearance.fills[0];
    const fill =
      ev?.overrideColor ??
      (firstFill && firstFill.enabled && firstFill.paint.kind === 'solid'
        ? firstFill.paint.color
        : 'none');
    const firstStroke = obj.appearance.strokes[0];
    const stroke =
      ev?.overrideStrokeColor ??
      (firstStroke && firstStroke.enabled !== false && firstStroke.paint.kind === 'solid'
        ? firstStroke.paint.color
        : 'none');
    const sw =
      ev?.overrideStrokeWidth ??
      (firstStroke && firstStroke.enabled !== false ? firstStroke.width : 0);
    if (obj.geometry.kind === 'ellipse') {
      content = (
        <ellipse
          cx={cx}
          cy={cy}
          rx={width / 2}
          ry={height / 2}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    } else if (obj.geometry.kind === 'rectangle') {
      content = (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={ev?.overrideCornerRadius ?? obj.geometry.radius}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    } else if (obj.geometry.kind === 'star') {
      const pts: string[] = [];
      const spikes = obj.geometry.points;
      const outerR = Math.min(width, height) / 2;
      const innerR = outerR * obj.geometry.innerRatio;
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (Math.PI / spikes) * i - Math.PI / 2;
        pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
      }
      content = (
        <polygon
          points={pts.join(' ')}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    } else if (obj.geometry.kind === 'polygon') {
      const pts = obj.geometry.points
        .map((p) => `${x + p.x},${y + p.y}`)
        .join(' ');
      content = (
        <polygon points={pts} fill={fill} stroke={stroke} strokeWidth={sw} />
      );
    }
  } else if (obj.kind === 'text') {
    const fill =
      ev?.overrideColor ??
      (obj.appearance.fills[0]?.paint.kind === 'solid'
        ? obj.appearance.fills[0].paint.color
        : '#1E293B');
    const textStr = ev?.overrideText ?? obj.text;
    const anchorX =
      obj.style.align === 'left'
        ? x
        : obj.style.align === 'right'
          ? x + width
          : cx;
    const textAnchor =
      obj.style.align === 'left'
        ? 'start'
        : obj.style.align === 'right'
          ? 'end'
          : 'middle';

    if (ev?.textUnits && ev.textUnits.length > 0 && !ev.overrideText) {
      const lines = textStr.split('\n');
      const lineStep = obj.style.fontSize * obj.style.lineHeight;
      const startY = cy - ((lines.length - 1) * lineStep) / 2;
      const approxCharW = obj.style.fontSize * 0.56 + obj.style.letterSpacing;

      const unitsByLine = new Map<number, typeof ev.textUnits>();
      for (const u of ev.textUnits) {
        const arr = unitsByLine.get(u.lineIndex) ?? [];
        arr.push(u);
        unitsByLine.set(u.lineIndex, arr);
      }

      content = (
        <g aria-label={textStr}>
          {lines.map((line, lineIdx) => {
            const lineUnits = unitsByLine.get(lineIdx) ?? [];
            const totalW = line.length * approxCharW;
            let cursorX =
              obj.style.align === 'left'
                ? x
                : obj.style.align === 'right'
                  ? x + width - totalW
                  : cx - totalW / 2;
            const lineY = startY + lineIdx * lineStep;

            return (
              <g key={lineIdx}>
                {lineUnits.map((unit, uIdx) => {
                  const unitW = unit.text.length * approxCharW;
                  const ux = cursorX + unitW / 2;
                  cursorX += unitW;
                  return (
                    <text
                      key={uIdx}
                      x={ux}
                      y={lineY}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontFamily={obj.style.fontFamily}
                      fontSize={obj.style.fontSize}
                      fontWeight={obj.style.fontWeight}
                      fontStyle={obj.style.italic ? 'italic' : 'normal'}
                      textDecoration={obj.style.underline ? 'underline' : undefined}
                      letterSpacing={obj.style.letterSpacing || undefined}
                      fill={fill}
                      opacity={unit.opacity}
                      transform={`translate(${unit.offsetX} ${unit.offsetY}) rotate(${unit.rotationDeg} ${ux} ${lineY}) translate(${ux} ${lineY}) scale(${unit.scale}) translate(${-ux} ${-lineY})`}
                    >
                      {unit.text}
                    </text>
                  );
                })}
              </g>
            );
          })}
        </g>
      );
    } else {
      content = (
        <text
          x={anchorX}
          y={cy}
          textAnchor={textAnchor}
          dominantBaseline="central"
          fontFamily={obj.style.fontFamily}
          fontSize={obj.style.fontSize}
          fontWeight={obj.style.fontWeight}
          fontStyle={obj.style.italic ? 'italic' : 'normal'}
          textDecoration={obj.style.underline ? 'underline' : undefined}
          letterSpacing={obj.style.letterSpacing || undefined}
          fill={fill}
        >
          {textStr.split('\n').map((line,index,lines)=><tspan key={index} x={anchorX}
            dy={index?obj.style.fontSize*obj.style.lineHeight:-(lines.length-1)*obj.style.fontSize*obj.style.lineHeight/2}>{line||'\u00a0'}</tspan>)}
        </text>
      );
    }
  } else if (obj.kind === 'button') {
    const btnStyle = resolveButtonVisualStyle(obj.button, ev?.overrideButtonStyleId);
    const fillPaint = ev?.overrideColor ?? btnStyle.fill;
    const strokePaint = ev?.overrideStrokeColor ?? btnStyle.stroke;
    const sw = ev?.overrideStrokeWidth ?? btnStyle.strokeWidth;
    const rawRadius = ev?.overrideCornerRadius ?? btnStyle.cornerRadius;
    const rx = Math.min(rawRadius, Math.min(width, height) / 2);
    const labelStr = ev?.overrideText ?? obj.button.label;
    const gradId = `cs-btn-grad-${obj.id}`;
    const shadowId = `cs-btn-shadow-${obj.id}`;
    const lines = labelStr.split('\n');
    const lineStep = btnStyle.fontSize * 1.2;

    content = (
      <g>
        {(btnStyle.gradientTo || btnStyle.shadowEnabled) && (
          <defs>
            {btnStyle.gradientTo && !ev?.overrideColor && (
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={btnStyle.fill} />
                <stop offset="100%" stopColor={btnStyle.gradientTo} />
              </linearGradient>
            )}
            {btnStyle.shadowEnabled && (
              <filter id={shadowId} x="-20%" y="-20%" width="140%" height="160%">
                <feDropShadow
                  dx={0}
                  dy={btnStyle.shadowOffsetY}
                  stdDeviation={btnStyle.shadowBlur / 2}
                  floodColor={btnStyle.shadowColor}
                />
              </filter>
            )}
          </defs>
        )}
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={rx}
          ry={rx}
          fill={btnStyle.gradientTo && !ev?.overrideColor ? `url(#${gradId})` : fillPaint}
          stroke={strokePaint}
          strokeWidth={sw}
          filter={btnStyle.shadowEnabled ? `url(#${shadowId})` : undefined}
        />
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={btnStyle.fontFamily}
          fontSize={btnStyle.fontSize}
          fontWeight={btnStyle.fontWeight}
          fill={btnStyle.textColor}
          style={{ userSelect: 'none' }}
        >
          {lines.map((line, index) => (
            <tspan
              key={index}
              x={cx}
              dy={index ? lineStep : -((lines.length - 1) * lineStep) / 2}
            >
              {line || '\u00a0'}
            </tspan>
          ))}
        </text>
      </g>
    );
  } else if (obj.kind === 'dataDisplay') {
    const fill =
      obj.appearance.fills[0]?.paint.kind === 'solid'
        ? obj.appearance.fills[0].paint.color
        : '#312E81';
    const value = session ? readValueRef(obj.binding, doc, session) : undefined;
    const initial =
      obj.binding.kind === 'variable'
        ? doc.variables[obj.binding.variableId]?.initial
        : undefined;
    const displayVal = formatDisplayValue(
      value?.ok ? value.value : initial,
      obj.format.prefix,
      obj.format.suffix,
    );
    content = (
      <text
        x={
          obj.style.align === 'right'
            ? x + width
            : obj.style.align === 'left'
              ? x
              : cx
        }
        y={cy}
        textAnchor={
          obj.style.align === 'right'
            ? 'end'
            : obj.style.align === 'left'
              ? 'start'
              : 'middle'
        }
        dominantBaseline="central"
        fontFamily={obj.style.fontFamily}
        fontSize={obj.style.fontSize}
        fontWeight={obj.style.fontWeight}
        fontStyle={obj.style.italic ? 'italic' : 'normal'}
        textDecoration={obj.style.underline ? 'underline' : undefined}
        letterSpacing={obj.style.letterSpacing || undefined}
        fill={fill}
      >
        {displayVal}
      </text>
    );
  }
  return content;
}
