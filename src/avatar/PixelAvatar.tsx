import { useMemo, type CSSProperties } from 'react';
import type { Lane } from '../content/types';
import { endingSheet } from './endings';
import { FRAME, FRAMES, hashSeed, spriteSheet } from './sprites';
import { STATUS_INFO, type Status } from './status';

/**
 * Animated pixel avatar. The sprite sheet is baked once per
 * (status, lane, seed) and played with a CSS steps() animation, so a crowd of
 * these costs no JS per frame. Use a multiple of 32 for `size` to keep
 * pixels crisp.
 */
export function PixelAvatar({
  status,
  lane,
  seed = '',
  size = 64,
  className = '',
  title,
  ending,
}: {
  status: Status;
  lane: Lane | null;
  seed?: string;
  size?: number;
  className?: string;
  title?: string;
  /** Ending id: show that ending's portrait instead of the status look. */
  ending?: string | null;
}) {
  const url = useMemo(() => (ending ? endingSheet(ending, seed) : spriteSheet(status, lane, seed)), [ending, status, lane, seed]);
  // desync crowds: each avatar starts its idle loop at a different frame
  const delay = useMemo(() => -((hashSeed(seed) % FRAMES) * 0.16), [seed]);
  const label = title ?? STATUS_INFO[status].label;
  const style = {
    width: size,
    height: size,
    backgroundImage: `url(${url})`,
    backgroundSize: `${size * FRAMES}px ${size}px`,
    animationDelay: `${delay}s`,
    '--sheet-w': `${size * FRAMES}px`,
  } as CSSProperties;
  return <div role="img" aria-label={label} title={label} className={`pixel-avatar shrink-0 ${className}`} style={style} />;
}

export { FRAME };
