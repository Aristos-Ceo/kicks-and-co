import type { CSSProperties } from 'react';
import { cutoutOf } from '@/lib/campaign';

/** Circular magnifier that zooms into a real product photograph (used for detail callouts). */
export default function Zoom({ image, x, y, scale = 4, label, className = '', style }: { image: string; x: number; y: number; scale?: number; label?: string; className?: string; style?: CSSProperties }) {
  const src = cutoutOf(image) || image;
  return (
    <span className={`of-zoom ${className}`} style={style} role="img" aria-label={label || 'Close-up detail'}>
      <span style={{ backgroundImage: `url("${src}")`, backgroundSize: `${scale * 100}% auto`, backgroundPosition: `${x}% ${y}%` }} />
    </span>
  );
}
