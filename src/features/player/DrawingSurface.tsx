import { useRef, useState } from 'react';
import type {
  Activity,
  ActivityRun,
  SceneObject,
  StudentStroke,
} from '../../domain/models';

export function DrawingSurface({
  activity,
  run,
  region,
  submit,
}: {
  activity: Extract<Activity, { kind: 'drawingTracing' }>;
  run: Extract<ActivityRun, { kind: 'drawingTracing' }>;
  region: SceneObject;
  submit: (stroke: StudentStroke) => void;
}) {
  const current = useRef<StudentStroke['points'] | null>(null);
  const [preview, setPreview] = useState<StudentStroke['points']>([]);
  const { position, size } = region.transform;
  const record = (event: React.PointerEvent<SVGRectElement>) => {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix || !current.current) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse(),
    );
    current.current.push({
      x: Math.max(0, Math.min(size.width, p.x)),
      y: Math.max(0, Math.min(size.height, p.y)),
      timeMs: Math.round(event.timeStamp),
      pressure: event.pressure,
    });
    setPreview([...current.current]);
  };
  const { color, width } = activity.config.brush;
  return (
    <g transform={`translate(${position.x} ${position.y})`}>
      {[...run.strokes.map((s) => s.points), preview].map((points, i) => (
        <polyline
          key={i}
          points={points.map((p) => p.x + ',' + p.y).join(' ')}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
          pointerEvents="none"
        />
      ))}
      <rect
        width={size.width}
        height={size.height}
        fill="transparent"
        className="cs-player__drawing-area"
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          current.current = [];
          e.currentTarget.setPointerCapture(e.pointerId);
          record(e);
        }}
        onPointerMove={record}
        onPointerUp={(e) => {
          record(e);
          if (current.current?.length) submit({ points: current.current });
          current.current = null;
          setPreview([]);
        }}
        onPointerCancel={() => {
          current.current = null;
          setPreview([]);
        }}
      />
    </g>
  );
}
