// Handgetekende lijnen zonder toeval dat per frame verandert: een vaste "bibber" per zaadje, zodat elke
// render hetzelfde is. Dat is de "mix": een strak kader met lijnen in de stijl van tekening-maken.

const rnd = (zaad: number) => {
  let s = zaad * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280 - 0.5;
  };
};

/** Een lijn van a naar b die een beetje bibbert en doorschiet, zoals met de hand. */
export function schetsLijn(x1: number, y1: number, x2: number, y2: number, zaad = 1, bibber = 6): string {
  const r = rnd(zaad);
  const mx = (x1 + x2) / 2 + r() * bibber * 2;
  const my = (y1 + y2) / 2 + r() * bibber * 2;
  return `M${x1 + r() * bibber},${y1 + r() * bibber} Q${mx},${my} ${x2 + r() * bibber},${y2 + r() * bibber}`;
}

/** Een rechthoek uit vier bibberende lijnen, twee keer getrokken. */
export function schetsRect(x: number, y: number, w: number, h: number, zaad = 1): string {
  const d: string[] = [];
  for (let k = 0; k < 2; k++) {
    const z = zaad * 10 + k * 5;
    d.push(schetsLijn(x, y, x + w, y, z + 1));
    d.push(schetsLijn(x + w, y, x + w, y + h, z + 2));
    d.push(schetsLijn(x + w, y + h, x, y + h, z + 3));
    d.push(schetsLijn(x, y + h, x, y, z + 4));
  }
  return d.join(" ");
}

/** Een ovaal die niet helemaal sluit en wat doorloopt, zoals een omcirkeling met een stift. */
export function schetsOvaal(cx: number, cy: number, rx: number, ry: number, zaad = 1): string {
  const r = rnd(zaad);
  const punten: string[] = [];
  const stappen = 40;
  for (let i = 0; i <= stappen + 6; i++) {
    const a = (i / stappen) * Math.PI * 2 - 0.4;
    const f = 1 + r() * 0.05 + (i / stappen) * 0.04;
    punten.push(`${(cx + Math.cos(a) * rx * f).toFixed(1)},${(cy + Math.sin(a) * ry * f).toFixed(1)}`);
  }
  return "M" + punten.join(" L");
}
