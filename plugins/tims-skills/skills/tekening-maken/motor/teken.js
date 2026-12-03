/*
 * teken.js - de tekenmotor van de skill tekening-maken (TimsSkills).
 *
 *   const { maakTekening } = require('../_motor/teken');
 *   const t = maakTekening({
 *     breedte: 1920, hoogte: 1080,
 *     stijl: 'potlood',                                   // 'schets' | 'potlood' | 'strak'
 *     kleuren: { inkt: '#2f333a', accent: '#d9730d' },    // door de gebruiker gekozen
 *   });
 *   t.vak(100, 100, 400, 200, { tekst: 'blad', soort: 'accent' });
 *   t.bewaar('fotosynthese');                            // -> fotosynthese.svg + .png naast dit script
 *
 * Er zijn bewust GEEN standaardkleuren: zonder kleuren van de gebruiker stopt de motor.
 * Uitleg: references/api.md en references/stijlen.md van de skill.
 *
 * Nodig (in dezelfde map): npm install   (roughjs, jsdom, @resvg/resvg-js)
 * Lettertypes: fonts/ naast dit bestand (Caveat en IBM Plex Sans, SIL Open Font License).
 */
const VERSIE = 1;

const { JSDOM } = require('jsdom');
const rough = require('roughjs');
const fs = require('fs');
const path = require('path');

const SVGNS = 'http://www.w3.org/2000/svg';

// ---------- manieren van tekenen ----------
// wiebel: hoe onregelmatig een lijn is (0 = liniaal). bocht: hoe hol lange lijnen staan.
// dikte: lijndikte. vulling: hoe een gekleurd vak gevuld wordt. letter: welk lettertype.
// korrel: grafietkorrel op de lijnen. hoek: afgeronde hoeken (enkel bij wiebel 0).
const STIJLEN = {
  schets:  { wiebel: 1.5, bocht: 1.2, dikte: 2.4, vulling: 'arcering', letter: 'hand',    korrel: false, hoek: 0 },
  potlood: { wiebel: 1.0, bocht: 0.7, dikte: 1.6, vulling: 'rand',     letter: 'gemengd', korrel: true,  hoek: 0 },
  strak:   { wiebel: 0,   bocht: 0,   dikte: 2.2, vulling: 'egaal',    letter: 'strak',   korrel: false, hoek: 12 },
};
const VULLINGEN = ['arcering', 'rand', 'egaal', 'geen'];
const LETTERS = ['hand', 'strak', 'gemengd'];

const FONTS = {
  hand:  { familie: 'Caveat', bestanden: { 400: 'Caveat-Regular.ttf', 700: 'Caveat-Bold.ttf' }, breedte: 0.42 },
  strak: { familie: 'IBM Plex Sans', bestanden: { 400: 'IBMPlexSans-Regular.ttf', 600: 'IBMPlexSans-SemiBold.ttf' }, breedte: 0.5 },
};

// ---------- kleuren ----------
const isHex = s => typeof s === 'string' && /^#?[0-9a-f]{6}$/i.test(s.trim());
const hex = s => '#' + s.trim().replace('#', '').toLowerCase();
const rgb = h => [1, 3, 5].map(i => parseInt(hex(h).slice(i, i + 2), 16));
const naarHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const meng = (a, b, t) => naarHex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t)); // t=0: a, t=1: b
function lum(h) {
  const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// maak een kleur donkerder (of lichter op een donker papier) tot tekst erin leesbaar is
function leesbaar(kleur, papier, min = 4.5) {
  const doel = lum(papier) > 0.4 ? '#000000' : '#ffffff';
  let k = kleur;
  for (let i = 1; contrast(k, papier) < min && i <= 20; i++) k = meng(kleur, doel, i * 0.05);
  return k;
}

function palet(kleuren) {
  if (!kleuren || !isHex(kleuren.inkt) || !isHex(kleuren.accent)) {
    throw new Error('Geen kleuren gekozen. Vraag de gebruiker eerst welke kleuren (zie references/kleuren.md) '
      + 'en geef ze mee: kleuren: { inkt: "#......", accent: "#......" }. Er zijn bewust geen standaardkleuren.');
  }
  const transparant = kleuren.papier === 'transparant';
  const papier = transparant || !kleuren.papier ? '#ffffff' : hex(kleuren.papier);
  const inkt = hex(kleuren.inkt);
  const rol = k => ({ lijn: hex(k), tekst: leesbaar(hex(k), papier), vlak: meng(hex(k), papier, 0.84), arcering: meng(hex(k), papier, 0.45) });
  const P = {
    papier, transparant, inkt,
    zacht: leesbaar(meng(inkt, papier, 0.4), papier),
    rollen: { inkt: { lijn: inkt, tekst: inkt, vlak: meng(inkt, papier, 0.9), arcering: meng(inkt, papier, 0.55) },
      accent: rol(kleuren.accent) },
  };
  P.rollen.zacht = { lijn: P.zacht, tekst: P.zacht, vlak: meng(inkt, papier, 0.92), arcering: meng(inkt, papier, 0.72) };
  (kleuren.extra || []).forEach((k, i) => {
    if (!isHex(k)) throw new Error(`extra kleur ${i + 1} is geen kleurcode: ${k}`);
    P.rollen['extra' + (i + 1)] = rol(k);
  });
  return P;
}

// ---------- de tekening ----------
function maakTekening(o = {}) {
  const W = o.breedte, H = o.hoogte;
  if (!W || !H) throw new Error('Geef breedte en hoogte mee: maakTekening({ breedte: 1920, hoogte: 1080, ... })');
  const basis = STIJLEN[o.stijl];
  if (!basis) throw new Error(`Onbekende stijl "${o.stijl}". Kies schets, potlood of strak.`);
  const S = { ...basis };
  for (const k of ['wiebel', 'bocht', 'dikte', 'vulling', 'letter', 'korrel', 'hoek']) if (o[k] !== undefined) S[k] = o[k];
  if (!VULLINGEN.includes(S.vulling)) throw new Error(`vulling moet een van ${VULLINGEN.join(', ')} zijn`);
  if (!LETTERS.includes(S.letter)) throw new Error(`letter moet een van ${LETTERS.join(', ')} zijn`);
  const P = palet(o.kleuren);
  const glad = S.wiebel === 0;

  const document = new JSDOM('<!DOCTYPE html><body></body>').window.document;
  const el = (naam, attrs = {}, ouder) => {
    const n = document.createElementNS(SVGNS, naam);
    for (const k in attrs) if (attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    if (ouder) ouder.appendChild(n);
    return n;
  };
  const svg = el('svg', { xmlns: SVGNS, viewBox: `0 0 ${W} ${H}`, width: W, height: H });
  const defs = el('defs', {}, svg);
  if (!P.transparant) el('rect', { width: W, height: H, fill: P.papier }, svg);
  if (S.korrel) {
    defs.innerHTML += '<filter id="korrel" x="-2%" y="-2%" width="104%" height="104%">'
      + '<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" result="ruis"/>'
      + '<feDisplacementMap in="SourceGraphic" in2="ruis" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>';
  }
  const lijnen = el('g', { filter: S.korrel ? 'url(#korrel)' : undefined }, svg);
  const teksten = el('g', {}, svg); // tekst altijd bovenop, zonder korrel
  const rc = rough.svg(svg);
  let zaad = 1; // elke vorm een eigen, vaste seed: opnieuw renderen geeft exact hetzelfde
  const ruw = (extra = {}) => ({ roughness: S.wiebel, bowing: S.bocht, strokeWidth: S.dikte, seed: zaad++, ...extra });

  const meldingen = [];
  const MIN = Math.round(Math.min(W, H) / 40);
  const gebruikt = new Set();

  const rolVan = naam => {
    if (!naam) return P.rollen.inkt;
    if (P.rollen[naam]) return P.rollen[naam];
    if (isHex(naam)) { meldingen.push(`losse kleurcode ${naam}: gebruik liever een rol uit het palet`); return { lijn: hex(naam), tekst: leesbaar(hex(naam), P.papier), vlak: meng(hex(naam), P.papier, 0.84), arcering: meng(hex(naam), P.papier, 0.45) }; }
    throw new Error(`Onbekende kleur "${naam}". Gebruik inkt, zacht, accent${Object.keys(P.rollen).filter(k => k.startsWith('extra')).map(k => ', ' + k).join('')}.`);
  };

  // ---------- tekst ----------
  const fontVan = hand => (S.letter === 'hand' || (S.letter === 'gemengd' && hand)) ? 'hand' : 'strak';
  const breedteVan = (s, grootte, hand) => String(s).length * grootte * FONTS[fontVan(hand)].breedte;
  // standaardgrootte: handschrift oogt kleiner, dus krijgt het een derde meer
  const standaard = hand => Math.round(MIN * 1.8 * (fontVan(hand) === 'hand' ? 1.3 : 1));

  function tekst(x, y, s, t = {}) {
    const f = fontVan(t.hand);
    const grootte = t.grootte || standaard(t.hand);
    const min = f === 'hand' ? Math.round(MIN * 1.15) : MIN;
    if (grootte < min) meldingen.push(`TE KLEIN: "${s}" is ${grootte}, minimum is ${min}`);
    const kleur = t.kleur && isHex(t.kleur) ? hex(t.kleur) : rolVan(t.kleur).tekst;
    const nodig = grootte >= MIN * 2 ? 3 : 4.5;
    if (contrast(kleur, P.papier) < nodig) meldingen.push(`SLECHT LEESBAAR: "${s}" (contrast ${contrast(kleur, P.papier).toFixed(1)})`);
    const anker = { links: 'start', midden: 'middle', rechts: 'end' }[t.uitlijning || 'midden'];
    const b = breedteVan(s, grootte, t.hand);
    const x0 = anker === 'start' ? x : anker === 'end' ? x - b : x - b / 2;
    if (x0 < 0 || x0 + b > W || y - grootte * 0.8 < 0 || y > H) meldingen.push(`BUITEN BEELD: "${s}"`);
    const gewicht = t.vet ? (f === 'hand' ? 700 : 600) : 400;
    gebruikt.add(`${f}:${gewicht}`);
    const n = el('text', { x, y, 'font-size': grootte, 'font-family': `'${FONTS[f].familie}'`, 'font-weight': gewicht,
      fill: kleur, 'text-anchor': anker, 'xml:space': 'preserve',
      // smalle rand in de papierkleur: tekst blijft leesbaar op arcering en over een lijn
      // (niet bij een doorzichtige achtergrond: daar zou het een wit randje op de dia geven)
      stroke: P.transparant ? undefined : (t.halo || P.papier), 'stroke-width': P.transparant ? undefined : Math.max(3, grootte * 0.14),
      'stroke-linejoin': 'round', 'paint-order': 'stroke' }, teksten);
    n.textContent = s;
    return n;
  }
  const notitie = (x, y, s, t = {}) => tekst(x, y, s, { kleur: 'zacht', ...t, hand: true });
  const regels = (x, y, arr, t = {}) => {
    const g = t.grootte || standaard(t.hand);
    arr.forEach((s, i) => tekst(x, y + i * g * (t.regelafstand || 1.2), s, t));
  };
  // tekst gecentreerd in een vak (x, y, b, h); meerdere regels mogen
  function tekstIn(x, y, b, h, s, t = {}) {
    const arr = Array.isArray(s) ? s : [s];
    const g = t.grootte || standaard(t.hand);
    const lh = g * (t.regelafstand || 1.2);
    const start = y + h / 2 - (arr.length - 1) * lh / 2 + g * 0.35;
    arr.forEach((r, i) => {
      if (breedteVan(r, g, t.hand) > b - 16) meldingen.push(`PAST NIET: "${r}" is te breed voor zijn vak (${Math.round(b)} breed)`);
      tekst(x + b / 2, start + i * lh, r, t);
    });
    if (arr.length * lh > h) meldingen.push(`PAST NIET: tekst "${arr[0]}..." is te hoog voor zijn vak`);
  }

  // ---------- vulling ----------
  function arceerPatroon(kleur) {
    const id = 'arc' + kleur.slice(1);
    if (!defs.querySelector('#' + id)) {
      defs.innerHTML += `<pattern id="${id}" patternUnits="userSpaceOnUse" width="10" height="10" patternTransform="rotate(-41)">`
        + `<line x1="0" y1="0" x2="0" y2="10" stroke="${kleur}" stroke-width="2.4"/></pattern>`;
    }
    return `url(#${id})`;
  }
  // geeft {lijn, vul} voor een vorm: vul is 'geen' | {egaal: kleur} | {arcering: kleur} | {rand: kleur}
  function opmaak(v = {}) {
    const soort = v.soort || 'wit';
    if (soort === 'leeg') return { lijn: rolVan(v.kleur).lijn, vul: null };
    if (soort === 'wit') return { lijn: rolVan(v.kleur).lijn, vul: { egaal: P.papier } };
    if (soort === 'gebied') return { lijn: P.zacht, vul: null, dun: true };
    const r = rolVan(soort);
    const mode = v.vulling || S.vulling;
    if (mode === 'geen') return { lijn: r.lijn, vul: { egaal: P.papier }, dik: true };
    if (mode === 'egaal') return { lijn: r.lijn, vul: { egaal: r.vlak }, dik: true };
    if (mode === 'arcering') return { lijn: r.lijn, vul: { arcering: r.arcering }, dik: true };
    return { lijn: r.lijn, vul: { rand: r.arcering }, dik: true };
  }
  const lijndikte = m => m.dun ? S.dikte * 0.7 : m.dik ? S.dikte * 1.35 : S.dikte;

  // ---------- vormen ----------
  function vorm(soort, args, m, v) {
    const stippel = v.stippel ? [14, 10] : undefined;
    const sw = lijndikte(m);
    if (glad) {
      const gemeen = { stroke: m.lijn, 'stroke-width': sw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
        'stroke-dasharray': stippel ? stippel.join(' ') : undefined };
      const vul = !m.vul ? 'none' : m.vul.egaal || (m.vul.arcering && arceerPatroon(m.vul.arcering)) || (m.vul.rand && arceerPatroon(m.vul.rand));
      const teken = (extra, vulling) => {
        if (soort === 'rect') { const [x, y, b, h] = args; return el('rect', { x, y, width: b, height: h, rx: S.hoek, fill: vulling, ...extra }, lijnen); }
        if (soort === 'ellipse') { const [cx, cy, b, h] = args; return el('ellipse', { cx, cy, rx: b / 2, ry: h / 2, fill: vulling, ...extra }, lijnen); }
        if (soort === 'polygon') return el('polygon', { points: args[0].map(p => p.join(',')).join(' '), fill: vulling, ...extra }, lijnen);
        if (soort === 'path') return el('path', { d: args[0], fill: vulling, ...extra }, lijnen);
      };
      const n = teken(gemeen, vul);
      if (m.vul && m.vul.rand && soort === 'rect') {
        const [x, y, b, h] = args, r = Math.max(12, Math.min(22, Math.min(b, h) * 0.14));
        el('rect', { x: x + r, y: y + r, width: b - 2 * r, height: h - 2 * r, rx: Math.max(0, S.hoek - r / 2), fill: P.papier }, lijnen);
        teken({ ...gemeen }, 'none'); // rand opnieuw bovenop
      }
      return n;
    }
    const opt = ruw({ stroke: m.lijn, strokeWidth: sw, strokeLineDash: stippel, disableMultiStroke: !!stippel });
    if (m.vul && m.vul.egaal) Object.assign(opt, { fill: m.vul.egaal, fillStyle: 'solid' });
    if (m.vul && (m.vul.arcering || m.vul.rand)) Object.assign(opt, { fill: m.vul.arcering || m.vul.rand, fillStyle: 'hachure', hachureAngle: -41, hachureGap: 7, fillWeight: 1.3 });
    const n = lijnen.appendChild(rc[{ rect: 'rectangle', ellipse: 'ellipse', polygon: 'polygon', path: 'path' }[soort]](...args, opt));
    if (m.vul && m.vul.rand && soort === 'rect') {
      const [x, y, b, h] = args, r = Math.max(12, Math.min(22, Math.min(b, h) * 0.14));
      lijnen.appendChild(rc.rectangle(x + r, y + r, b - 2 * r, h - 2 * r, ruw({ roughness: S.wiebel * 0.6, stroke: 'none', fill: P.papier, fillStyle: 'solid' })));
    }
    return n;
  }

  const api = { W, H, MIN, stijl: S, palet: P, VERSIE };

  api.tekst = tekst;
  api.notitie = notitie;
  api.regels = regels;

  // tekstopties voor tekst in een vorm: de rand rond de letters krijgt de kleur van het vlak
  const binnen = (v, m) => ({ grootte: v.grootte, vet: v.vet, hand: v.hand, kleur: v.tekstkleur,
    halo: m.vul && m.vul.egaal ? m.vul.egaal : undefined });
  api.vak = (x, y, b, h, v = {}) => {
    const m = opmaak(v);
    vorm('rect', [x, y, b, h], m, v);
    if (v.soort === 'gebied' && v.tekst) notitie(x + 24, y + Math.round((v.grootte || standaard(true)) * 1.15), v.tekst, { uitlijning: 'links', grootte: v.grootte });
    else if (v.tekst !== undefined && v.tekst !== '') tekstIn(x, y, b, h, v.tekst, binnen(v, m));
  };
  api.cirkel = (cx, cy, d, v = {}) => {
    const m = opmaak(v);
    vorm('ellipse', [cx, cy, d, d], m, v);
    if (v.tekst) tekstIn(cx - d * 0.36, cy - d * 0.36, d * 0.72, d * 0.72, v.tekst, binnen(v, m));
  };
  api.ellips = (cx, cy, b, h, v = {}) => {
    const m = opmaak(v);
    vorm('ellipse', [cx, cy, b, h], m, v);
    if (v.tekst) tekstIn(cx - b * 0.36, cy - h * 0.36, b * 0.72, h * 0.72, v.tekst, binnen(v, m));
  };
  api.veelhoek = (punten, v = {}) => vorm('polygon', [punten], opmaak(v), v);
  api.pad = (d, v = {}) => vorm('path', [d], opmaak({ soort: 'leeg', ...v }), v);

  api.lijn = (x1, y1, x2, y2, v = {}) => {
    const kleur = rolVan(v.kleur).lijn;
    const sw = v.dik ? S.dikte * 1.5 : S.dikte;
    if (glad) return el('line', { x1, y1, x2, y2, stroke: kleur, 'stroke-width': sw, 'stroke-linecap': 'round',
      'stroke-dasharray': v.stippel ? '14 10' : undefined }, lijnen);
    return lijnen.appendChild(rc.line(x1, y1, x2, y2, ruw({ stroke: kleur, strokeWidth: sw,
      strokeLineDash: v.stippel ? [14, 10] : undefined, disableMultiStroke: !!v.stippel })));
  };
  function punt(x, y, hoek, v) {
    const len = v.punt || Math.max(16, S.dikte * 7), sp = 0.45;
    const a = [x - len * Math.cos(hoek - sp), y - len * Math.sin(hoek - sp)];
    const b = [x - len * Math.cos(hoek + sp), y - len * Math.sin(hoek + sp)];
    if (glad) {
      const kleur = rolVan(v.kleur).lijn;
      el('polygon', { points: `${x},${y} ${a.join(',')} ${b.join(',')}`, fill: kleur, stroke: kleur,
        'stroke-width': S.dikte, 'stroke-linejoin': 'round' }, lijnen);
    } else {
      api.lijn(x, y, a[0], a[1], { ...v, stippel: false });
      api.lijn(x, y, b[0], b[1], { ...v, stippel: false });
    }
  }
  api.pijl = (x1, y1, x2, y2, v = {}) => {
    api.lijn(x1, y1, x2, y2, v);
    punt(x2, y2, Math.atan2(y2 - y1, x2 - x1), v);
    if (v.tweezijdig) punt(x1, y1, Math.atan2(y1 - y2, x1 - x2), v);
  };
  // gebogen pijl; (cx, cy) is het punt waar de bocht naartoe trekt
  api.boogpijl = (x1, y1, cx, cy, x2, y2, v = {}) => {
    const kleur = rolVan(v.kleur).lijn, sw = v.dik ? S.dikte * 1.5 : S.dikte;
    const d = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
    if (glad) el('path', { d, fill: 'none', stroke: kleur, 'stroke-width': sw, 'stroke-linecap': 'round',
      'stroke-dasharray': v.stippel ? '14 10' : undefined }, lijnen);
    else lijnen.appendChild(rc.path(d, ruw({ stroke: kleur, strokeWidth: sw, strokeLineDash: v.stippel ? [14, 10] : undefined })));
    punt(x2, y2, Math.atan2(y2 - cy, x2 - cx), v);
    if (v.tweezijdig) punt(x1, y1, Math.atan2(y1 - cy, x1 - cx), v);
  };
  // opmerkingsballon met een streepje naar (naarX, naarY)
  api.ballon = (x, y, b, h, s, naarX, naarY, v = {}) => {
    api.lijn(x + b / 2, y + h / 2, naarX, naarY, { kleur: v.kleur || 'zacht' });
    api.vak(x, y, b, h, { soort: 'wit', kleur: v.kleur || 'zacht' });
    tekstIn(x, y, b, h, s, { hand: true, kleur: v.kleur || 'zacht', grootte: v.grootte, vet: true });
  };

  // ---------- bewaren ----------
  // t.bewaar('naam')                 -> naam.svg en naam.png naast het script
  // t.bewaar('naam', { map: 'x' })   -> in map x (relatief aan het script)
  // t.bewaar('naam', { schaal: 2 })  -> PNG twee keer zo groot (scherper op een groot scherm of in druk)
  api.bewaar = (naam, b = {}) => {
    const scriptMap = require.main && require.main.filename ? path.dirname(require.main.filename) : process.cwd();
    const map = path.resolve(scriptMap, b.map || '.');
    fs.mkdirSync(map, { recursive: true });

    const nodig = [...gebruikt].map(s => { const [f, w] = s.split(':'); return { f, w, bestand: path.join(__dirname, 'fonts', FONTS[f].bestanden[w]) }; });
    const ontbreekt = nodig.filter(n => !fs.existsSync(n.bestand));
    if (ontbreekt.length) meldingen.push('LETTERTYPE ONTBREEKT: ' + ontbreekt.map(n => path.basename(n.bestand)).join(', ') + ' (kopieer de map fonts/ opnieuw uit de skill)');
    const aanwezig = nodig.filter(n => fs.existsSync(n.bestand));
    const stijl = el('style');
    stijl.textContent = aanwezig.map(n => `@font-face{font-family:'${FONTS[n.f].familie}';font-weight:${n.w};`
      + `src:url(data:font/ttf;base64,${fs.readFileSync(n.bestand).toString('base64')}) format('truetype');}`).join('');
    svg.insertBefore(stijl, svg.firstChild);

    const svgTekst = svg.outerHTML;
    fs.writeFileSync(path.join(map, naam + '.svg'), svgTekst);
    const { Resvg } = require('@resvg/resvg-js');
    const r = new Resvg(svgTekst, {
      font: { fontFiles: aanwezig.map(n => n.bestand), loadSystemFonts: false, defaultFontFamily: 'IBM Plex Sans' },
      fitTo: b.schaal && b.schaal !== 1 ? { mode: 'zoom', value: b.schaal } : { mode: 'original' },
      background: P.transparant ? undefined : P.papier,
    });
    fs.writeFileSync(path.join(map, naam + '.png'), r.render().asPng());
    stijl.remove();

    meldingen.forEach(m => console.warn(m));
    console.log(`${naam}.png klaar in ${map}` + (meldingen.length ? `  (${meldingen.length} meldingen, zie hierboven)` : ''));
  };

  return api;
}

module.exports = { maakTekening, STIJLEN, VERSIE, contrast, meng };
