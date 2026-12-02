import type { ArtworkDocument, ArtworkNode, Paint } from '../../domain/models';
import { createId } from '../../domain/ids';
import { ColorPicker } from '../../components/ui/ColorPicker';
import { NumericScrubInput } from '../../components/ui/NumericScrubInput';

export function FillEditor({
  node,
  colors,
  onChange,
}: {
  node: ArtworkNode;
  colors: ArtworkDocument['documentColors'];
  onChange: (paint: Paint) => void;
}) {
  const paint = node.appearance.fills.find((fill) => fill.enabled)?.paint;
  const baseColor =
    paint?.kind === 'solid'
      ? paint.color
      : (paint?.stops[0]?.color ?? '#8B7CF6');
  function changeKind(kind: Paint['kind']) {
    if (kind === 'solid') {
      onChange({ kind, color: baseColor, opacity: paint?.opacity ?? 1 });
      return;
    }
    if (paint && paint.kind !== 'solid') {
      onChange({ ...paint, kind });
      return;
    }
    const { width, height } = node.transform.size;
    onChange({
      kind,
      start: { x: kind === 'linearGradient' ? 0 : width / 2, y: height / 2 },
      end: { x: Math.max(width, 1), y: height / 2 },
      opacity: paint?.opacity ?? 1,
      stops: [
        { id: createId('stop'), offset: 0, color: baseColor, opacity: 1 },
        { id: createId('stop'), offset: 1, color: '#ffffff', opacity: 1 },
      ],
    });
  }
  return (
    <>
      <div className="cs-prop-row">
        <label>
          Fill{' '}
          <select
            aria-label="Fill type"
            className="cs-canvas-toolbar__select"
            value={paint?.kind ?? ''}
            onChange={(e) => changeKind(e.target.value as Paint['kind'])}
          >
            {!paint && (
              <option value="" disabled>
                None
              </option>
            )}
            <option value="solid">Solid</option>
            <option value="linearGradient">Linear</option>
            <option value="radialGradient">Radial</option>
          </select>
        </label>
      </div>
      {!paint || paint.kind === 'solid' ? (
        <ColorPicker
          label="Fill color"
          value={baseColor}
          documentColors={colors}
          onChange={(color) =>
            onChange({ kind: 'solid', color, opacity: paint?.opacity ?? 1 })
          }
        />
      ) : (
        <>
          {paint.stops.map((stop, i) => (
            <div key={stop.id} className="cs-prop-row">
              <ColorPicker
                label={'Stop ' + (i + 1)}
                value={stop.color}
                documentColors={colors}
                onChange={(color) =>
                  onChange({
                    ...paint,
                    stops: paint.stops.map((s) =>
                      s.id === stop.id ? { ...s, color } : s,
                    ),
                  })
                }
              />
              <NumericScrubInput
                label="Offset"
                value={stop.offset * 100}
                min={0}
                max={100}
                unit="%"
                onChange={(pct) =>
                  onChange({
                    ...paint,
                    stops: paint.stops
                      .map((s) =>
                        s.id === stop.id ? { ...s, offset: pct / 100 } : s,
                      )
                      .sort((a, b) => a.offset - b.offset),
                  })
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="cs-btn cs-btn--sm"
            onClick={() =>
              onChange({
                ...paint,
                stops: [...paint.stops]
                  .reverse()
                  .map((stop) => ({ ...stop, offset: 1 - stop.offset })),
              })
            }
          >
            Reverse gradient
          </button>
        </>
      )}
    </>
  );
}
