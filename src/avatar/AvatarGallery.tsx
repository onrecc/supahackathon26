import { ENDINGS } from '../content/core';
import { LANE_INFO, LANES } from '../content/types';
import { MIDWAY_IDS, midwayTitle } from './endings';
import { PixelAvatar } from './PixelAvatar';
import { spriteSheet } from './sprites';
import { STATUS_INFO, STATUSES } from './status';

/** Every status x lane, for reviewing the art. Open the site with ?avatars */
export function AvatarGallery() {
  return (
    <div className="fixed inset-0 overflow-y-auto thin-scroll p-6">
      <h1 className="text-2xl font-bold">Pixel avatars</h1>
      <p className="text-sm text-zinc-400 mb-6">11 statuses, 5-frame idle loops. Shirt = lane, skin/hair = seed.</p>

      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(220px,1fr))] mb-10">
        {STATUSES.map((s) => (
          <div key={s} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 flex flex-col items-center text-center">
            <PixelAvatar status={s} lane="founder" seed="gallery" size={128} />
            <div className="mt-2 font-semibold" style={{ color: STATUS_INFO[s].color }}>
              {STATUS_INFO[s].label}
            </div>
            <div className="text-xs text-zinc-400">{STATUS_INFO[s].blurb}</div>
            <a className="text-[10px] text-zinc-600 mt-2 hover:text-zinc-300" href={spriteSheet(s, 'founder', 'gallery')} download={`avatar-${s}.png`}>
              sprite sheet ↓
            </a>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-2">Frames</h2>
      <div className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(500px,1fr))] mb-10">
        {STATUSES.map((s) => (
          <div key={s} className="flex items-center gap-3">
            <span className="w-24 text-xs text-zinc-400">{STATUS_INFO[s].label}</span>
            <img src={spriteSheet(s, 'founder', 'gallery')} alt="" width={400} height={80} style={{ imageRendering: 'pixelated' }} className="bg-zinc-900 rounded" />
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-1">Midway, age 26 ({MIDWAY_IDS.length})</h2>
      <p className="text-xs text-zinc-500 mb-3">Lane at 26 x leading stats x on track or not. Hover for details.</p>
      <div className="mb-8">
        {LANES.map((lane) => (
          <div key={lane} className="flex flex-wrap gap-0.5 mb-1 items-center">
            <span className="w-20 text-xs shrink-0" style={{ color: LANE_INFO[lane].color }}>
              {LANE_INFO[lane].label}
            </span>
            {MIDWAY_IDS.filter((id) => id.split('.')[1] === lane).map((id) => (
              <PixelAvatar key={id} status="grinding" lane={lane} seed="gallery" ending={id} size={64} title={midwayTitle(id)} />
            ))}
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-1">All {ENDINGS.length} endings</h2>
      <p className="text-xs text-zinc-500 mb-3">Every ending has its own portrait. Hover for the title.</p>
      {(['secret', 'early', 'full'] as const).map((kind) => (
        <div key={kind} className="mb-6">
          <h3 className="text-sm font-semibold text-zinc-300 mb-1 capitalize">
            {kind} ({ENDINGS.filter((e) => e.kind === kind).length})
          </h3>
          {(kind === 'secret' ? [null] : LANES).map((lane) => (
            <div key={lane ?? 'all'} className="flex flex-wrap gap-0.5 mb-1 items-center">
              {lane && (
                <span className="w-20 text-xs shrink-0" style={{ color: LANE_INFO[lane].color }}>
                  {LANE_INFO[lane].label}
                </span>
              )}
              {ENDINGS.filter((e) => e.kind === kind && (lane === null || e.lane === lane)).map((e) => (
                <PixelAvatar key={e.id} status="ghost" lane={e.lane ?? null} seed="gallery" ending={e.id} size={kind === 'full' ? 32 : 64} title={`${e.emoji} ${e.title}`} />
              ))}
            </div>
          ))}
        </div>
      ))}

      <h2 className="text-lg font-semibold mb-2">By lane and seed</h2>
      <div className="space-y-2">
        {LANES.map((lane) => (
          <div key={lane} className="flex items-center gap-1 flex-wrap">
            <span className="w-20 text-xs" style={{ color: LANE_INFO[lane].color }}>
              {LANE_INFO[lane].label}
            </span>
            {STATUSES.map((s, i) => (
              <PixelAvatar key={s} status={s} lane={lane} seed={`${lane}-${i}`} size={64} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
