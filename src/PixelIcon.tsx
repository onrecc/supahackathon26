/** Tiny 8x8 pixel-art icons, drawn as crisp SVG rects. */
const ICONS = {
  grave: ['..####..', '.#....#.', '#..##..#', '#.####.#', '#..##..#', '#..##..#', '#......#', '########'],
  person: ['..####..', '.######.', '.#.##.#.', '.######.', '..####..', '.######.', '########', '##.##.##'],
  fork: ['#.....#.', '#.....#.', '#.....#.', '.#...#..', '..#.#...', '...#....', '...#....', '...#....'],
  coin: ['..####..', '.#....#.', '#..##..#', '#.#....#', '#.#....#', '#..##..#', '.#....#.', '..####..'],
  live: ['........', '..####..', '.######.', '.######.', '.######.', '.######.', '..####..', '........'],
} as const;

export type IconName = keyof typeof ICONS;

function rects(name: IconName) {
  const out: [number, number][] = [];
  ICONS[name].forEach((row, y) => [...row].forEach((c, x) => c === '#' && out.push([x, y])));
  return out;
}

export function PixelIcon({ name, size = 16, color = 'currentColor', className }: { name: IconName; size?: number; color?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" shapeRendering="crispEdges" className={className} aria-hidden>
      {rects(name).map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />
      ))}
    </svg>
  );
}

/** Same icon for use inside another SVG, centered on (0,0). */
export function PixelIconG({ name, size = 12, color }: { name: IconName; size?: number; color: string }) {
  const s = size / 8;
  return (
    <g transform={`translate(${-size / 2},${-size / 2}) scale(${s})`} shapeRendering="crispEdges">
      {rects(name).map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />
      ))}
    </g>
  );
}
