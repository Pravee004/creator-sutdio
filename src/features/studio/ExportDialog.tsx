import React, { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import type { ProjectDocument } from '../../domain/models';
import type { BlobRepository } from '../../ports/storage';
import {
  exportArtworkPng,
  exportCanopyProjectArchive,
  exportInteractiveLessonZip,
  probeExportCapabilities,
  renderArtworkToSvgString,
  triggerBlobDownload,
} from '../../adapters/export/exportEngine';
import { ModalDialog } from '../../components/ui/ModalDialog';

export interface ExportDialogProps {
  open: boolean;
  onClose: () => void;
  project: ProjectDocument;
  blobRepo: BlobRepository;
}

export const ExportDialog: React.FC<ExportDialogProps> = ({
  open,
  onClose,
  project,
  blobRepo,
}) => {
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const artwork = Object.values(project.artworks).filter(a => !!a);
  const [artId, setArtId] = useState('');
  const selectedArt = artwork.find(art => art?.id === artId) ?? artwork[0];
  const [resolveVideo,setResolveVideo] = useState(false);
  const recording = useRef<AbortController | null>(null);
  useEffect(() => {
    if (!open) { recording.current?.abort(); setResolveVideo(false); setStatus(null); }
    return () => recording.current?.abort();
  }, [open]);
  const caps = probeExportCapabilities();

  const runExport = async (kind: 'canopy' | 'interactive' | 'svg' | 'png' | 'video') => {
    setBusy(true);
    setStatus('Preparing export…');
    try {
      if (kind === 'canopy') {
        const blob = await exportCanopyProjectArchive(project, blobRepo);
        triggerBlobDownload(blob, `${project.name.replace(/\s+/g, '_')}.canopy`);
        setStatus('Exported editable .canopy project archive.');
      } else if (kind === 'interactive') {
        const blob = await exportInteractiveLessonZip(project, blobRepo);
        triggerBlobDownload(blob, `${project.name.replace(/\s+/g, '_')}_lesson.zip`);
        setStatus('Exported interactive HTML lesson package (.zip).');
      } else if (kind === 'video') {
        const abort = new AbortController();
        recording.current = abort;
        const { exportLinearVideo } = await import('../../adapters/export/videoExport');
        const blob = await exportLinearVideo(project, blobRepo, abort.signal, pct => setStatus('Recording video · ' + pct + '%'));
        triggerBlobDownload(blob, project.name + '.webm');
        setStatus('Exported linear video.');
      } else if (selectedArt) {
        const blob = kind === 'svg' ? new Blob([renderArtworkToSvgString(selectedArt)], { type: 'image/svg+xml' }) : await exportArtworkPng(selectedArt);
        triggerBlobDownload(blob, selectedArt.name + '.' + kind);
        setStatus('Exported ' + selectedArt.name + '.' + kind);
      }
    } catch (e) {
      setStatus(e instanceof Error ? e.message : 'Export failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModalDialog open={open} title="Export Project & Lesson" onClose={onClose} size="md">
      <div className="cs-panel-content__list">
        <div className="cs-list-item">
          <div>
            <div className="cs-list-item__name">Editable Project Archive (.canopy)</div>
            <div className="cs-list-item__meta">
              Full project JSON + referenced media assets. Re-importable in Canopy Studio.
            </div>
          </div>
          <button
            type="button"
            className="cs-btn cs-btn--sm cs-btn--primary"
            disabled={busy}
            onClick={() => void runExport('canopy')}
          >
            <Download size={14} />
            <span>Export</span>
          </button>
        </div>

        <div className="cs-list-item">
          <div>
            <div className="cs-list-item__name">Interactive Lesson Package (.zip)</div>
            <div className="cs-list-item__meta">
              Static HTML5 lesson bundle for compatible HTTP(S) hosting.
            </div>
          </div>
          <button
            type="button"
            className="cs-btn cs-btn--sm cs-btn--primary"
            disabled={busy}
            onClick={() => void runExport('interactive')}
          >
            <Download size={14} />
            <span>Export</span>
          </button>
        </div>

        <div className="cs-list-item">
          <div>
            <label className="cs-role-field">Artwork
              <select value={selectedArt?.id ?? ''} onChange={e => setArtId(e.target.value)}>
                {artwork.map(art => art && <option key={art.id} value={art.id}>{art.name}</option>)}
              </select>
            </label>
          </div>
          <div className="cs-list-item__actions">{(['svg','png'] as const).map(kind => <button key={kind} className="cs-btn cs-btn--sm"
            disabled={busy || !selectedArt} onClick={() => void runExport(kind)}>{kind.toUpperCase()}</button>)}</div>
        </div>
        <div className="cs-list-item">
          <div className="cs-role-field">
            <div className="cs-list-item__name">Linear video (.webm)</div>
            {caps.webmVideo ? <label><input type="checkbox" checked={resolveVideo} onChange={e => setResolveVideo(e.target.checked)}/>
              Render scene order with timeline motion and audio. Skip learner input, event feedback and branches.</label> :
              <span>WebM recording unavailable in this browser.</span>}
          </div>
          <button className="cs-btn cs-btn--sm" disabled={!caps.webmVideo || !resolveVideo || busy} onClick={() => void runExport('video')}>Record</button>
        </div>

        {status && (
          <div className="cs-list-item__meta" role="status">
            {status}
          </div>
        )}
      </div>
    </ModalDialog>
  );
};
