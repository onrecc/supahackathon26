import { LANE_INFO, type Lane } from '../content/types';
import { endingSheet } from './endings';
import { FRAME } from './sprites';

const W = 1200;
const H = 630;
const PIXEL = 'Silkscreen, ui-monospace, monospace';
const SANS = 'Inter, ui-sans-serif, system-ui, sans-serif';

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxW && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * A 1200x630 PNG share card: the ending's pixel portrait, its title and
 * epitaph, how the life went, and the site address.
 */
export async function shareCardPng(opts: {
  endingId: string;
  seed: string;
  lane: Lane | null;
  title: string;
  epitaph: string;
  subtitle: string;
  site: string;
}): Promise<Blob> {
  await Promise.all([document.fonts.load(`32px ${PIXEL}`), document.fonts.load(`28px ${SANS}`)]).catch(() => {});
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const accent = opts.lane ? LANE_INFO[opts.lane].color : '#3ecf8e';

  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(0, 0, W, H);
  // pixel border in the lane colour
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, W, 12);
  ctx.fillRect(0, H - 12, W, 12);
  ctx.fillRect(0, 0, 12, H);
  ctx.fillRect(W - 12, 0, 12, H);

  // portrait: frame 0 of the sprite sheet, scaled 14x with hard pixels
  const sheet = await loadImage(endingSheet(opts.endingId, opts.seed));
  const scale = 14;
  const size = FRAME * scale;
  const px = 60;
  const py = (H - size) / 2;
  ctx.fillStyle = '#000000';
  ctx.fillRect(px - 8, py - 8, size + 16, size + 16);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(px - 12, py - 12, size + 24, size + 24);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sheet, 0, 0, FRAME, FRAME, px, py, size, size);

  // text column
  const tx = px + size + 60;
  const tw = W - tx - 60;
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#3ecf8e';
  ctx.font = `28px ${PIXEL}`;
  ctx.fillText('fork my life.', tx, 70);

  ctx.fillStyle = '#a1a1aa';
  ctx.font = `22px ${PIXEL}`;
  ctx.fillText(opts.subtitle, tx, 120);

  ctx.fillStyle = '#ffffff';
  let fs = 52;
  ctx.font = `${fs}px ${PIXEL}`;
  let title = wrap(ctx, opts.title, tw);
  while (title.length > 3 && fs > 30) {
    fs -= 4;
    ctx.font = `${fs}px ${PIXEL}`;
    title = wrap(ctx, opts.title, tw);
  }
  let y = 170;
  for (const l of title) {
    ctx.fillText(l, tx, y);
    y += fs * 1.15;
  }

  ctx.fillStyle = '#d4d4d8';
  ctx.font = `italic 28px ${SANS}`;
  y += 20;
  const lines = wrap(ctx, `"${opts.epitaph}"`, tw);
  const room = Math.max(1, Math.floor((H - 140 - y) / 38));
  if (lines.length > room) lines.splice(room - 1, lines.length, `${lines[room - 1].replace(/\W*\S*$/, '')}…"`);
  for (const l of lines) {
    ctx.fillText(l, tx, y);
    y += 38;
  }

  ctx.fillStyle = '#a1a1aa';
  ctx.font = `22px ${PIXEL}`;
  ctx.fillText("what's your ending?", tx, H - 120);
  ctx.fillStyle = accent;
  ctx.font = `26px ${PIXEL}`;
  ctx.fillText(opts.site.replace(/^https?:\/\//, ''), tx, H - 86);

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png'));
}
