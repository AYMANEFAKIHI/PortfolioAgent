/** The label of the floating "back home" pill, painted on canvas at `pr` px per content px. */
export function ctaPrint(w: number, h: number, u: number, pr: number, label: string) {
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(w * pr);
  cv.height = Math.ceil(h * pr);
  const c = cv.getContext('2d')!;
  c.scale(pr, pr);
  const family = getComputedStyle(document.body).fontFamily;
  c.font = `600 ${20 * u}px ${family}`;
  c.fillStyle = '#09090b';
  c.textBaseline = 'middle';
  c.textAlign = 'center';
  c.fillText(`${label}  →`, w / 2, h / 2 + u, w - 24 * u);
  return cv;
}
