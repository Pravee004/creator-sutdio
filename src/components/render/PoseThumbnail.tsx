import React from 'react';
import { ImageOff } from 'lucide-react';
import type { CharacterPose, ProjectDocument } from '../../domain/models';
import { ArtworkThumbnail } from './ArtworkRenderer';
import { useMediaSource } from './useMediaSource';

export const PoseThumbnail: React.FC<{
  pose?: CharacterPose;
  doc: ProjectDocument;
  className?: string;
}> = ({ pose, doc, className }) => {
  const mediaUrl = useMediaSource(pose?.imageSource?.blobId);
  if (!pose) {
    return (
      <div className={`cs-pose-thumb ${className ?? ''}`}>
        <ImageOff size={14} aria-label="Missing pose" />
      </div>
    );
  }

  const art = pose.artworkId ? doc.artworks[pose.artworkId] : undefined;
  const off = pose.offset ?? { x: 0, y: 0 };
  const sc = pose.scale ?? 1;
  const style: React.CSSProperties | undefined =
    off.x !== 0 || off.y !== 0 || sc !== 1
      ? {
          transform: `translate(${off.x * 0.18}px, ${off.y * 0.18}px) scale(${sc})`,
          transformOrigin: `${(pose.registration?.x ?? 0.5) * 100}% ${(pose.registration?.y ?? 1) * 100}%`,
        }
      : undefined;

  if (art) {
    return (
      <div className={`cs-pose-thumb ${className ?? ''}`} style={style}>
        <ArtworkThumbnail artwork={art} />
      </div>
    );
  }
  if (pose.imageSource) {
    return (
      <div className={`cs-pose-thumb ${className ?? ''}`} style={style}>
        {mediaUrl ? (
          <img className="cs-image-thumbnail" src={mediaUrl} alt="" />
        ) : (
          <ImageOff size={14} aria-label="Pose image unavailable" />
        )}
      </div>
    );
  }
  return (
    <div className={`cs-pose-thumb ${className ?? ''}`}>
      <ImageOff size={14} aria-label="Pose artwork unavailable" />
    </div>
  );
};
