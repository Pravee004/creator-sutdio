import { useState } from 'react';
import { useProjectStore } from '../../application/projectStore';
import { useEditorStore } from '../../application/editorStore';
import { pathData } from '../../domain/pathGeometry';
import type { PathSegment } from '../../domain/models';
import { EditablePathHandles } from '../design/PathHandles';

export function MotionPathOverlay({ zoom }: { zoom: number }) {
  const actionId = useEditorStore((s) => s.selectedActionId);
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const action = actionId && doc?.actions[actionId];
  const [preview, setPreview] = useState<PathSegment[] | null>(null);
  if (
    !doc ||
    !action ||
    action.category !== 'motion' ||
    action.spec.type !== 'moveAlongPath' ||
    action.target.kind !== 'object'
  )
    return null;
  const obj = doc.objects[action.target.objectId];
  if (!obj) return null;
  const path = preview ?? action.spec.segments;
  const transform = `translate(${obj.transform.size.width / 2} ${obj.transform.size.height / 2})`;
  return (
    <g aria-label="Motion path controls">
      <path
        transform={transform}
        d={pathData(path.map((s) => s.command))}
        className="cs-motion-path"
      />
      <EditablePathHandles
        key={action.id}
        segments={path}
        transform={transform}
        radius={4.5 / zoom}
        preview={setPreview}
        commit={(segments) => {
          if (action.spec.type === 'moveAlongPath')
            dispatch({
              type: 'replaceAction',
              actionId: action.id,
              next: { ...action, spec: { ...action.spec, segments } },
            });
        }}
      />
    </g>
  );
}
