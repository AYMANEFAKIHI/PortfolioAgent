export interface PageWords {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
}

/** splits `text` into lines no wider than `max` with the context's current font */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = [''];
  for (const word of text.split(' ')) {
    const next = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word;
    if (ctx.measureText(next).width <= max || !lines[lines.length - 1]) lines[lines.length - 1] = next;
    else lines.push(word);
  }
  return lines;
}

/**
 * The page behind the water, painted as the tank's back wall so the water can
 * splash over it and bend it. Same tokens as app/globals.css: #09090b, the
 * #ff3b2f glow, Anton for the headline, Geist Mono for the label.
 */
export function drawPage(W: number, H: number, pr: number, words: PageWords) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(W * pr);
  c.height = Math.ceil(H * pr);
  const ctx = c.getContext('2d')!;
  ctx.scale(pr, pr);

  const root = getComputedStyle(document.documentElement);
  const font = (name: string, fallback: string) => root.getPropertyValue(name).trim() || fallback;
  const display = font('--font-anton', 'Impact');
  const sans = font('--font-geist', 'sans-serif');
  const mono = font('--font-geist-mono', 'monospace');
  const spacing = (px: number) => ((ctx as unknown as { letterSpacing: string }).letterSpacing = `${px}px`);

  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, H * 0.3, 0, W / 2, H * 0.3, Math.max(W, H) * 0.45);
  glow.addColorStop(0, 'rgba(255,59,47,0.26)');
  glow.addColorStop(0.55, 'rgba(255,59,47,0.07)');
  glow.addColorStop(1, 'rgba(255,59,47,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  // headline, as wide as the screen allows but never taller than the room above the water
  const title = words.title.toUpperCase();
  ctx.font = `400 100px ${display}`;
  spacing(0);
  const size = Math.min((W * 0.88) / (ctx.measureText(title).width / 100), H * 0.2);
  const top = Math.max(84, H * 0.14);

  ctx.fillStyle = '#ff3b2f';
  const eye = Math.max(11, Math.min(14, W * 0.012));
  ctx.font = `500 ${eye}px ${mono}`;
  spacing(eye * 0.22);
  ctx.fillText(words.eyebrow.toUpperCase(), W / 2 + eye * 0.11, top);

  // the .metal fade of the hero, kept light enough to read
  const baseline = top + size * 1.08;
  const metal = ctx.createLinearGradient(0, baseline - size * 0.9, 0, baseline);
  metal.addColorStop(0, '#ff3b2f');
  metal.addColorStop(0.55, '#e22f25');
  metal.addColorStop(1, '#7a1a15');
  ctx.fillStyle = metal;
  ctx.font = `400 ${size}px ${display}`;
  spacing(0);
  ctx.fillText(title, W / 2, baseline);

  const sub = Math.max(14, Math.min(19, W * 0.016));
  ctx.fillStyle = '#a1a1aa';
  ctx.font = `400 ${sub}px ${sans}`;
  wrap(ctx, words.text, Math.min(W - 40, 640)).forEach((line, i) => ctx.fillText(line, W / 2, baseline + sub * 2.4 + i * sub * 1.55));
  return c;
}
