import type { ImageAsset } from '../../domain/models';
import { useMediaSource } from './useMediaSource';
import { ImageOff } from 'lucide-react';

export function ImageThumbnail({asset}:{asset:ImageAsset}) {
  const url=useMediaSource(asset.source.blobId);
  return url?<img className="cs-image-thumbnail" src={url} alt=""/>:<ImageOff size={16} aria-label="Image unavailable"/>;
}
