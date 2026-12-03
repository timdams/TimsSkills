// Bouwt een interactieve kennisclip uit clip.mjs:
//   index.html   de compositie voor HyperFrames (npm run render → mp4)
//   speler/      de speler: statische map, werkt zonder server en vanaf file:// (publiceren of in een LMS zetten)
// Zelfde motor als de Kennisclip Generator (timdams/kennisclip-generator: server/speler.ts en server/compositie.ts),
// maar zonder afhankelijkheden. Gebruik: node bouw.mjs [clip.mjs]
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const MAP = process.cwd();
const BRON = process.argv[2] ?? "clip.mjs";
const clip = (await import(pathToFileURL(path.resolve(MAP, BRON)).href)).default;

/* ---------------- maten en tempo (zoals in de generator) ---------------- */
const TEKENS_PER_SEC = 24; // typetempo
const LEESTEMPO = 2; // woorden per seconde
const OVERLAP = 0.45; // de volgende scène komt over de vorige
const DENKTIJD = 5; // bedenktijd bij een vraag (enkel zichtbaar in de mp4)
const ONTHUL = 2.2; // zo lang blijft het antwoord minstens staan
const CODE_RAND = 22;
const REGELHOOGTE = 1.7;
const NT_B = 520; // kolom met notities
const NT_TUSSEN = 70;
const NT_F = 30;
const NT_PAD = 20;
const NT_AFSTAND = 18;
const VOUW = " { … }";
const LETTERS = "ABCD";

const round = (n) => Math.round(n * 1000) / 1000;
const e = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const metVet = (t) => e(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const woorden = (t) => String(t ?? "").split(/\s+/).filter(Boolean).length;
const lees = (t) => Math.max(1.5, woorden(t) / LEESTEMPO);
const waarschuwingen = [];
const waarschuw = (i, t) => waarschuwingen.push(`scène ${i + 1}: ${t}`);

/* ---------------- syntaxkleuring: eenvoudig, voor talen met C-syntax (C#, Java, JavaScript, C, ...) ---------------- */
const SLEUTELWOORDEN = new Set(
  (clip.sleutelwoorden ??
    "abstract async await bool break case catch char class const continue decimal default do double else enum false finally float for foreach function if import in int interface let long namespace new null object out override private protected public readonly ref return static string struct switch this throw true try using var void while").split(/\s+/),
);
function kleur(regel) {
  const delen = [];
  const re = /(\/\/.*$)|(\$?"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+)|([^\sA-Za-z_\d"'$]+|\$)/g;
  let m;
  while ((m = re.exec(regel))) {
    const [t] = m;
    if (m[1]) delen.push(`<span style="color:var(--code-zacht)">${e(t)}</span>`);
    else if (m[2]) delen.push(`<span style="color:var(--code-str)">${e(t)}</span>`);
    else if (m[3]) delen.push(`<span style="color:var(--code-num)">${e(t)}</span>`);
    else if (m[4] && SLEUTELWOORDEN.has(t)) delen.push(`<span style="color:var(--code-kw)">${e(t)}</span>`);
    else delen.push(e(t));
  }
  return delen.join("");
}

/* ---------------- code: wat er al stond, wat ingeklapt is ---------------- */
// Langste gemeenschappelijke deelrij: een regel die al in de vorige code stond, staat er meteen (op haar plaats).
function bestaandeRegels(vorige, regels) {
  const n = vorige.length, m = regels.length;
  const l = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) l[i][j] = vorige[i] === regels[j] ? l[i + 1][j + 1] + 1 : Math.max(l[i + 1][j], l[i][j + 1]);
  const uit = new Array(m).fill(false);
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (vorige[i] === regels[j]) (uit[j] = true), i++, j++;
    else if (l[i + 1][j] >= l[i][j + 1]) i++;
    else j++;
  }
  return uit;
}
// Ingeklapte methoden zoals in een editor: de signatuur met { … }, het blok eronder verborgen (accolades tellen).
function verborgenRegels(regels, namen = []) {
  const verborgen = regels.map(() => false);
  const ingeklapt = new Set();
  for (const naam of namen) {
    const sig = regels.findIndex((r) => r.includes(`${naam}(`) && !r.trim().endsWith(";"));
    if (sig < 0) continue;
    let diepte = 0, begonnen = false;
    for (let j = sig; j < regels.length; j++) {
      for (const t of regels[j]) {
        if (t === "{") (diepte++, (begonnen = true));
        if (t === "}") diepte--;
      }
      if (j > sig) verborgen[j] = true;
      if (begonnen && diepte === 0) break;
    }
    if (begonnen) ingeklapt.add(sig);
  }
  return { verborgen, ingeklapt };
}
function rijen(c) {
  const { verborgen, ingeklapt } = verborgenRegels(c.regels, c.inklappen);
  let n = 0;
  const rij = verborgen.map((v) => (v ? n : n++));
  const lengte = c.regels.map((r, k) => (verborgen[k] ? 0 : r.length + (ingeklapt.has(k) ? VOUW.length : 0)));
  return { verborgen, ingeklapt, rij, lengte, zichtbaar: n };
}

/* ---------------- stappen per scène ---------------- */
// Een stap: [begin, halte] (dan staat alles in beeld), daarna leestijd tot `volgende`. De speler stopt op de halte.
function stappenVan(s, t0, vorige) {
  const stap = (begin, halte, volgende, soort) => ({ begin: round(begin), halte: round(halte), volgende: round(volgende), soort });
  if (s.type === "titel") {
    const halte = t0 + 1.2;
    return { stappen: [stap(t0, halte, halte + lees(`${s.titel} ${s.ondertitel ?? ""}`), "scene")] };
  }
  if (s.type === "opsomming") {
    const uit = [];
    let begin = t0;
    s.punten.forEach((p, k) => {
      const halte = (k === 0 ? t0 + 0.5 : begin + 0.05) + 0.6;
      const volgende = halte + lees(`${k === 0 ? (s.titel ?? "") : ""} ${p.tekst ?? p}`);
      uit.push(stap(begin, halte, volgende, "punt"));
      begin = volgende;
    });
    return { stappen: uit };
  }
  if (s.type === "vraag") {
    const halte1 = t0 + 0.6 + (s.keuzes?.length ?? 0) * 0.15 + 0.7;
    const stil = round(halte1 + 0.3);
    const onthul = stil + (s.denktijd ?? DENKTIJD);
    const halte2 = onthul + 0.75;
    return { stappen: [stap(t0, halte1, onthul, "vraag"), stap(onthul, halte2, halte2 + Math.max(ONTHUL, lees(s.antwoord)), "antwoord")], stil };
  }
  if (s.type === "code") return codeStappen(s, t0, vorige, stap);
  const duur = s.duur ?? 4;
  return { stappen: [stap(t0, t0 + duur - 0.5, t0 + duur, "scene")] };
}

// Code: één stap per notitie (typen tot haar regel, dan oplichten en de notitie); het programma draait vlak voor
// notitie `uitvoerOpNotitie`, of in een eigen stap op het einde.
function codeStappen(s, t0, vorige, stap) {
  const nt = s.notities ?? [];
  const uitvoerBij = s.uitvoer && s.uitvoerOpNotitie !== undefined && s.uitvoerOpNotitie < nt.length ? s.uitvoerOpNotitie : -1;
  const { verborgen } = verborgenRegels(s.regels, s.inklappen);
  const bestaat = bestaandeRegels(vorige ?? [], s.regels).map((b, j) => b || verborgen[j]);
  const typ = [], tNotitie = [], stappen = [];
  let run, getypt = 0, t = t0 + 0.55, begin = t0;
  const typTot = (regel) => {
    for (; getypt < Math.min(regel, s.regels.length); getypt++) {
      const r = s.regels[getypt], meteen = bestaat[getypt];
      const duur = meteen ? 0 : Math.max(0.12, r.length / TEKENS_PER_SEC);
      typ.push({ regel: getypt + 1, start: round(t), duur: round(duur), tekens: r.length, meteen });
      if (!meteen) t += duur + 0.06;
    }
  };
  const draai = () => {
    typTot(s.regels.length);
    run = round(t + 0.1);
    return run + 0.5 + String(s.uitvoer).split("\n").length * 0.22 + (s.fout ? 1.0 : 0.4);
  };
  const sluit = (soort, halte, tekst) => {
    const volgende = halte + lees(tekst);
    stappen.push(stap(begin, halte, volgende, soort));
    begin = volgende;
    t = volgende + 0.1;
  };
  nt.forEach((n, k) => {
    if (k === uitvoerBij) t = draai() + 0.2;
    typTot(n.regel);
    tNotitie.push(round(t + 0.1));
    let halte = t + 1.0;
    if (k === nt.length - 1 && !(s.uitvoer && uitvoerBij < 0)) {
      t = halte;
      typTot(s.regels.length);
      halte = Math.max(halte, t + 0.2);
    }
    sluit("notitie", halte, n.tekst);
  });
  if (s.uitvoer && uitvoerBij < 0) sluit("uitvoer", draai(), s.uitvoer);
  if (!stappen.length) {
    typTot(s.regels.length);
    sluit("scene", t + 0.3, "");
  }
  return { stappen, typ, notities: tNotitie, run };
}

/* ---------------- plannen: tijden van alle scènes ---------------- */
let t = 0;
let vorigeCode = null;
const plannen = clip.scenes.map((s, i) => {
  const vorige = s.vanVorige ? vorigeCode : null;
  const plan = stappenVan(s, round(t), vorige);
  const laatste = i === clip.scenes.length - 1 ? 0.6 : 0;
  const duur = round(plan.stappen.at(-1).volgende - t + laatste);
  const p = { s, i, start: round(t), duur, ...plan };
  if (s.type === "code") vorigeCode = s.regels;
  if (s.type === "vraag" && s.code?.regels) vorigeCode = s.code.regels;
  t += duur;
  return p;
});
const totaal = round(t);

/* ---------------- HTML per scène ---------------- */
const kop = (s, id) => (s.titel ? `<div class="kop" id="${id}-kop"><div class="titel">${e(s.titel)}</div><div class="titel-streep" id="${id}-streep"></div></div>` : "");

function codeMaat(s) {
  const breed = s.notities?.length ? 1620 - NT_B - NT_TUSSEN : 1620;
  const { zichtbaar, lengte } = rijen(s);
  // Een lange regel (vaak een foutmelding) breekt af: tel de regels zoals ze in de terminal staan
  // (32px mono = 19,5px per teken, 56px padding).
  const perRegel = Math.floor((1620 - 56) / 19.5);
  const uitRegels = s.uitvoer ? Math.min(6, String(s.uitvoer).split("\n").reduce((n, r) => n + Math.max(1, Math.ceil(r.length / perRegel)), 0)) : 0;
  const hoogte = 770 - (s.titel ? 125 : 0) - (s.uitvoer ? 130 + 46.4 * uitRegels : 0) - 110;
  const px = Math.max(18, Math.min(40, Math.floor((breed - 150) / (Math.max(20, ...lengte) * 0.61)), Math.floor(hoogte / (Math.max(1, zichtbaar) * REGELHOOGTE))));
  return { breed, px };
}

function cirkel(n) {
  const w = (n + 0.9) * 60, h = 195;
  const x = (v) => Math.round((v / 100) * w), y = (v) => Math.round((v / 40) * h);
  return { viewBox: `0 0 ${w} ${h}`, d: `M${x(10)} ${y(9)} C ${x(30)} ${y(1)}, ${x(78)} ${y(1)}, ${x(93)} ${y(11)} C ${x(102)} ${y(19)}, ${x(96)} ${y(33)}, ${x(70)} ${y(37)} C ${x(45)} ${y(40)}, ${x(12)} ${y(38)}, ${x(5)} ${y(27)} C ${x(0)} ${y(18)}, ${x(8)} ${y(9)}, ${x(26)} ${y(6)}` };
}
function kronkel(n) {
  const w = n * 60, stap = 30, golven = Math.max(2, Math.round(w / stap));
  let d = "M0 16";
  for (let i = 0; i < golven; i++) d += ` Q ${Math.round(i * stap + stap / 2)} ${i % 2 ? 30 : 2}, ${Math.round((i + 1) * stap)} 16`;
  return { viewBox: `0 0 ${w} 32`, d };
}

// Notities: op de hoogte van hun regel, uit elkaar geschoven als ze overlappen; de pijl loopt naar het einde van de regel.
function notitieOpbouw(s) {
  const { breed, px } = codeMaat(s);
  const lh = px * REGELHOOGTE;
  const kopje = s.uitvoer ? 68 : 65; // gemeten in Chrome; met de ▶-knop iets hoger
  const rj = rijen(s);
  const hoogte = kopje + 2 * CODE_RAND + rj.zichtbaar * lh;
  const regelY = (r) => kopje + CODE_RAND + ((rj.rij[r - 1] ?? r - 1) + 0.5) * lh;
  const perRegel = Math.floor((NT_B - 2 * NT_PAD - 6) / (NT_F * 0.52));
  const blokken = s.notities.map((n) => {
    const h = Math.round(Math.max(1, Math.ceil(n.tekst.length / perRegel)) * NT_F * 1.3 + 2 * NT_PAD);
    return { top: regelY(n.regel) - h / 2, h };
  });
  for (let k = 1; k < blokken.length; k++) blokken[k].top = Math.max(blokken[k].top, blokken[k - 1].top + blokken[k - 1].h + NT_AFSTAND);
  const teLaag = (blokken.at(-1)?.top ?? 0) + (blokken.at(-1)?.h ?? 0) - hoogte;
  if (teLaag > 0) blokken.forEach((b) => (b.top -= teLaag));
  for (const b of blokken) b.top = Math.round(Math.max(0, b.top));
  const pijlen = s.notities.map((n, k) => {
    const regel = (s.regels[n.regel - 1] ?? "").trimEnd();
    const lengte = (regel.length && regel.length + (rj.ingeklapt.has(n.regel - 1) ? VOUW.length : 0)) || (s.regels.slice(n.regel).find((r) => r.trim())?.search(/\S/) ?? 4);
    const x2 = round(30 + 2.2 * px + (lengte + 0.6) * 0.6 * px), y2 = round(regelY(n.regel));
    const x1 = breed + NT_TUSSEN - 8, y1 = round(blokken[k].top + blokken[k].h / 2);
    const bocht = Math.max(40, (x1 - x2) * 0.4);
    return { d: `M${x1} ${y1} C ${round(x1 - bocht)} ${y1}, ${round(x2 + bocht)} ${y2}, ${x2} ${y2}`, kop: `M${x2 + 18} ${y2 - 11} L${x2} ${y2} L${x2 + 18} ${y2 + 11}` };
  });
  return { hoogte: round(hoogte), blokken, pijlen, links: breed + NT_TUSSEN };
}

function codeHtml(s, id) {
  const nt = s.notities ?? [];
  const rj = rijen(s);
  const marks = (k) => {
    const uit = [];
    nt.forEach((n, ni) => {
      const kol = n.token && n.regel === k + 1 ? s.regels[k].indexOf(n.token) : -1;
      if (kol < 0) return;
      const v = cirkel(n.token.length);
      uit.push(`<svg class="cirkel" id="${id}-m${ni}" style="left:calc(${kol}ch - .45ch);width:calc(${n.token.length}ch + .9ch)" viewBox="${v.viewBox}" preserveAspectRatio="none"><path pathLength="1" d="${v.d}"/></svg>`);
    });
    if (s.fout && s.fout.regel === k + 1) {
      const kol = s.fout.token ? s.regels[k].indexOf(s.fout.token) : -1;
      const [van, lang] = kol >= 0 ? [kol, s.fout.token.length] : [s.regels[k].search(/\S/), s.regels[k].trim().length];
      const v = kronkel(lang);
      uit.push(`<svg class="kronkel" id="${id}-kr" style="left:${van}ch;width:${lang}ch" viewBox="${v.viewBox}" preserveAspectRatio="none"><path pathLength="1" d="${v.d}"/></svg>`);
    }
    return uit.join("");
  };
  const regels = s.regels
    .map(
      (r, k) =>
        `<div class="coderegel" id="${id}-r${k + 1}"${rj.verborgen[k] ? ' style="display:none"' : ""}><div class="licht" id="${id}-l${k + 1}" style="opacity:0"></div>${s.fout?.regel === k + 1 ? `<div class="licht fout" id="${id}-lf" style="opacity:0"></div>` : ""}<span class="nr">${k + 1}</span><span class="tekst"><span class="typ" id="${id}-t${k + 1}">${kleur(r)}</span>${rj.ingeklapt.has(k) ? `<span class="vouw">${e(VOUW)}</span>` : ""}${marks(k)}</span></div>`,
    )
    .join("");
  const uitvoer = s.uitvoer
    ? `<div class="terminal${s.fout ? " fout" : ""}" id="${id}-uit">${
        s.fout
          ? `<div class="kopbalk"><svg class="waarschuwing" id="${id}-icoon" viewBox="0 0 24 24"><path d="M12 2.5 1.5 21h21L12 2.5Z"/><path class="uitroep" d="M12 9v5.5M12 17.6v.4"/></svg><span>FOUT</span></div>`
          : `<div class="kopbalk"><span class="prompt">&gt;</span><span>UITVOER</span></div>`
      }<div class="uitregels">${String(s.uitvoer).split("\n").map((r, k) => `<div class="uitregel" id="${id}-u${k}" style="opacity:0">${e(r) || "&nbsp;"}</div>`).join("")}</div></div>`
    : "";
  const { breed, px } = codeMaat(s);
  const blok = `<div class="codeblok" id="${id}-code" style="width:${breed}px;--code-px:${px}px"><div class="kopje"><span>${e(s.bestand ?? "")}</span>${s.uitvoer ? `<span class="run" id="${id}-run">▶</span>` : ""}</div><div class="regels">${regels}</div></div>`;
  let zone = blok;
  if (nt.length) {
    const o = notitieOpbouw(s);
    const blokken = nt.map((n, k) => `<div class="nt-blok" id="${id}-nt${k}" style="left:${o.links}px;top:${o.blokken[k].top}px;width:${NT_B}px;opacity:0">${metVet(n.tekst)}</div>`).join("");
    const pijlen = o.pijlen.map((p, k) => `<g id="${id}-np${k}" style="opacity:0"><path class="lijn" pathLength="1" d="${p.d}"/><path class="kop" id="${id}-npk${k}" d="${p.kop}" style="opacity:0"/></g>`).join("");
    zone = `<div class="nt-zone">${blok}<svg class="nt-pijlen" viewBox="0 0 1620 ${o.hoogte}" width="1620" height="${o.hoogte}">${pijlen}</svg>${blokken}</div>`;
  }
  return `<div class="midden"><div class="camera" id="${id}-cam">${zone}</div>${uitvoer}</div>${s.fout ? `<div class="flits" id="${id}-flits" style="opacity:0"></div>` : ""}`;
}

// Vraag: met code links (zoals naast een paneel) of alleen; keuzes, timer (enkel in de mp4) en het antwoord.
function vraagHtml(s, id) {
  const y = 110 + (s.titel ? 120 : 0), h = 880 - y, codeB = 1000;
  const vlak = s.code ? { x: 150 + codeB + 70, y, b: 1620 - codeB - 70, h } : { x: 150, y, b: 1620, h };
  let naast = "";
  if (s.code) {
    const c = { regels: s.code.regels, inklappen: s.code.inklappen };
    const rj = rijen(c);
    const px = Math.max(16, Math.min(34, Math.floor((codeB - 60) / (Math.max(16, ...rj.lengte) * 0.6 + 2.2)), Math.floor((h - 58 - 44 - 20) / (rj.zichtbaar * REGELHOOGTE))));
    const regels = c.regels
      .map((r, k) => `<div class="coderegel"${rj.verborgen[k] ? ' style="display:none"' : ""}><span class="nr">${k + 1}</span><span class="tekst">${kleur(r)}${rj.ingeklapt.has(k) ? `<span class="vouw">${e(VOUW)}</span>` : ""}</span></div>`)
      .join("");
    naast = `<div class="naast" style="top:${y}px;height:${h}px;width:${codeB}px"><div class="codeblok" id="${id}-code" style="--code-px:${px}px"><div class="kopje"><span>${e(s.code.bestand ?? "")}</span></div><div class="regels">${regels}</div></div></div>`;
  }
  const n = Math.ceil(s.denktijd ?? DENKTIJD);
  const smal = Boolean(s.code);
  const keuzes = (s.keuzes ?? [])
    .map((k, i) => `<div class="vs-keuze" id="${id}-k${i}"><div class="aan" id="${id}-k${i}-aan" style="opacity:0"></div><span class="letter">${LETTERS[i]}</span><span class="ktekst">${metVet(k)}</span>${i === s.juist ? `<span class="ok" id="${id}-ok" style="opacity:0">✓</span>` : ""}</div>`)
    .join("");
  const cijfers = Array.from({ length: n }, (_, k) => `<span class="cijfer" id="${id}-c${n - k}" style="opacity:0">${n - k}</span>`).join("");
  const klok = `<div class="vs-timer" id="${id}-timer" style="opacity:0"><div class="vs-klok"><svg viewBox="0 0 100 100"><circle class="spoor" cx="50" cy="50" r="44"/><circle class="rest" id="${id}-ring" cx="50" cy="50" r="44" pathLength="1"/></svg>${cijfers}</div><span class="hint">Denk even na</span></div>`;
  const antwoord = `<div class="vs-antwoord" id="${id}-antw" style="opacity:0"><span class="label">Antwoord</span><span class="waarde">${metVet(s.antwoord)}</span></div>`;
  const rooster = !smal && (s.keuzes?.length ?? 0) > 2 ? " rooster" : "";
  return `${naast}<div class="vs${smal ? " smal" : ""}" style="left:${vlak.x}px;top:${vlak.y}px;width:${vlak.b}px;height:${vlak.h}px"><div class="vs-vraag" id="${id}-vraag">${metVet(s.vraag)}</div>${keuzes ? `<div class="vs-keuzes${rooster}">${keuzes}</div>` : ""}<div class="vs-onder">${klok}${antwoord}</div></div>`;
}

function sceneHtml(p) {
  const { s, i } = p;
  const id = `s${i}`;
  const laatste = i === plannen.length - 1;
  // `klasse`: extra klasse, bv. scene-kerncijfer om de lay-out van een visualisatie uit motor.css te lenen.
  const attr = `id="${id}" class="clip scene scene-${s.type === "vraag" ? "voorspel" : s.type} stappen${s.klasse ? ` ${s.klasse}` : ""}" data-start="${p.start}" data-duration="${round(p.duur + (laatste ? 0 : OVERLAP))}" data-track-index="${i % 2 ? 3 : 0}"`;
  if (s.type === "titel")
    return `<div ${attr}><div class="links" id="${id}-links">${s.kicker ? `<div class="kicker">${e(s.kicker)}</div>` : ""}<div class="titel">${e(s.titel)}</div><div class="titel-streep"></div>${s.ondertitel ? `<div class="ondertitel">${e(s.ondertitel)}</div>` : ""}</div></div>`;
  if (s.type === "opsomming") {
    const punten = s.punten
      .map((x, k) => {
        const pt = typeof x === "string" ? { tekst: x } : x;
        return `<div class="punt" id="${id}-p${k}" style="opacity:0"><span class="pnr"><span class="ster">✱<span class="ster-aan" id="${id}-p${k}-ster">✱</span></span>${String(k + 1).padStart(2, "0")}</span><span class="ptekst">${metVet(pt.tekst)}</span>${pt.code ? `<span class="pcode" id="${id}-p${k}-code">${e(pt.code)}</span>` : ""}</div>`;
      })
      .join("");
    return `<div ${attr}>${kop(s, id)}<div class="punten">${punten}</div></div>`;
  }
  if (s.type === "code") return `<div ${attr}>${kop(s, id)}${codeHtml(s, id)}</div>`;
  if (s.type === "vraag") return `<div ${attr}>${kop(s, id)}${vraagHtml(s, id)}</div>`;
  return `<div ${attr}>${kop(s, id)}${s.html ?? ""}</div>`;
}

/* ---------------- animatie per scène (tl-code als tekst, seek-veilig: fromTo met absolute tijden) ---------------- */
function sceneAnimatie(p) {
  const { s, i } = p;
  const id = `#s${i}`;
  const t0 = p.start;
  const a = [];
  const laatste = i === plannen.length - 1;
  const inkomend = (sel, tt, van = "{opacity:0,y:30}") => a.push(`tl.fromTo("${sel}",${van},{opacity:1,y:0,x:0,scale:1,duration:0.65,ease:"back.out(1.3)"},${round(tt)});`);
  const binnen = s.type === "code" ? "{opacity:0,x:140}" : "{opacity:0,y:50,scale:0.985}";
  a.push(`tl.fromTo("${id}",${binnen},{opacity:1,x:0,y:0,scale:1,duration:0.6,ease:"power3.out"},${t0});`);
  if (!laatste)
    a.push(
      `tl.fromTo("${id}",{opacity:1},{opacity:0,duration:0.25,ease:"power1.out",immediateRender:false},${round(t0 + p.duur - 0.05)});`,
      `tl.fromTo("${id}",{y:0,scale:1},{y:-40,scale:0.97,duration:${OVERLAP},ease:"power2.in",immediateRender:false},${round(t0 + p.duur - 0.05)});`,
    );
  if (s.titel && s.type !== "titel") {
    inkomend(`${id}-kop`, t0 + 0.2);
    a.push(`tl.fromTo("${id}-streep",{scaleX:0,transformOrigin:"0% 50%"},{scaleX:1,duration:0.5,ease:"power2.out"},${round(t0 + 0.45)});`);
  }
  if (s.type === "titel") inkomend(`${id}-links`, t0 + 0.1);

  if (s.type === "opsomming") {
    const tijden = p.stappen.map((x, k) => round(k === 0 ? t0 + 0.5 : x.begin + 0.05));
    s.punten.forEach((x, k) => {
      const sel = `${id}-p${k}`, tt = tijden[k];
      a.push(
        `tl.fromTo("${sel}",{opacity:0,y:24},{opacity:1,y:0,duration:0.5,ease:"power3.out"},${tt});`,
        `tl.fromTo("${sel}-ster",{opacity:0,scale:0.3,rotation:-90},{opacity:1,scale:1,rotation:0,duration:0.45,ease:"back.out(2.2)"},${tt});`,
      );
      if (x.code) a.push(`tl.fromTo("${sel}-code",{opacity:0,x:24},{opacity:1,x:0,duration:0.45,ease:"back.out(1.4)"},${round(tt + 0.15)});`);
      const tNa = tijden[k + 1];
      if (tNa === undefined) return;
      a.push(`tl.fromTo("${sel}",{opacity:1},{opacity:0.38,duration:0.35,immediateRender:false},${tNa});`, `tl.fromTo("${sel}-ster",{opacity:1},{opacity:0,duration:0.3,immediateRender:false},${tNa});`);
    });
  }

  if (s.type === "code") {
    inkomend(`${id}-code`, t0 + 0.2, "{opacity:0,y:24}");
    for (const r of p.typ) {
      if (r.meteen) continue;
      const tt = `${id}-t${r.regel}`;
      a.push(
        `tl.fromTo("${id}-r${r.regel}",{opacity:0},{opacity:1,duration:0.01},${r.start});`,
        `tl.fromTo("${tt}",{width:"0ch"},{width:"${r.tekens}ch",duration:${r.duur},ease:"steps(${Math.max(1, r.tekens)})"},${r.start});`,
        `tl.set("${tt}",{borderRightColor:"var(--accent)"},${r.start});`,
        `tl.set("${tt}",{borderRightColor:"transparent"},${round(r.start + r.duur + 0.15)});`,
      );
    }
    const nt = s.notities ?? [];
    nt.forEach((n, k) => {
      const tt = p.notities[k], volgende = p.notities[k + 1];
      a.push(`tl.fromTo("${id}-l${n.regel}",{opacity:0},{opacity:1,duration:0.25,immediateRender:false},${round(tt)});`);
      const cirkelOk = n.token && s.regels[n.regel - 1]?.includes(n.token);
      if (cirkelOk) a.push(`tl.fromTo("${id}-m${k} path",{strokeDashoffset:1},{strokeDashoffset:0,autoRound:false,duration:0.5,ease:"power1.inOut"},${round(tt + 0.1)});`);
      a.push(
        `tl.fromTo("${id}-nt${k}",{opacity:0,x:30},{opacity:1,x:0,duration:0.45,ease:"back.out(1.4)",immediateRender:false},${round(tt + 0.1)});`,
        `tl.fromTo("${id}-np${k}",{opacity:0},{opacity:1,duration:0.01,immediateRender:false},${round(tt + 0.2)});`,
        `tl.fromTo("${id}-np${k} .lijn",{strokeDashoffset:1},{strokeDashoffset:0,autoRound:false,duration:0.45,ease:"power1.inOut"},${round(tt + 0.2)});`,
        `tl.fromTo("${id}-npk${k}",{opacity:0},{opacity:1,duration:0.12,immediateRender:false},${round(tt + 0.62)});`,
      );
      if (volgende === undefined) return;
      if (nt[k + 1].regel !== n.regel) a.push(`tl.to("${id}-l${n.regel}",{opacity:0,duration:0.2},${volgende});`);
      if (cirkelOk) a.push(`tl.to("${id}-m${k}",{opacity:0,duration:0.2},${volgende});`);
      a.push(`tl.fromTo("${id}-nt${k}",{opacity:1},{opacity:0.42,duration:0.3,immediateRender:false},${volgende});`, `tl.fromTo("${id}-np${k}",{opacity:1},{opacity:0,duration:0.25,immediateRender:false},${volgende});`);
    });
    if (s.uitvoer) {
      const tRun = p.run, tUit = round(tRun + 0.5);
      a.push(`tl.fromTo("${id}-run",{scale:1,color:"var(--code-zacht)"},{scale:0.8,color:"var(--accent)",duration:0.12},${tRun});`, `tl.to("${id}-run",{scale:1,duration:0.18},${round(tRun + 0.13)});`);
      inkomend(`${id}-uit`, tRun + 0.2);
      String(s.uitvoer).split("\n").forEach((_, k) => a.push(`tl.fromTo("${id}-u${k}",{opacity:0},{opacity:1,duration:0.05},${round(tUit + k * 0.22)});`));
      if (s.fout)
        a.push(
          `tl.fromTo("${id}-lf",{opacity:0},{opacity:1,duration:0.15},${tUit});`,
          `tl.fromTo("${id}-kr path",{strokeDashoffset:1},{strokeDashoffset:0,autoRound:false,duration:0.35,ease:"none"},${tUit});`,
          `tl.fromTo("${id}-code",{x:0},{keyframes:{x:[0,-14,12,-9,6,-3,0]},duration:0.45,ease:"none",immediateRender:false},${tUit});`,
          `tl.fromTo("${id}-flits",{opacity:0},{opacity:0.22,duration:0.06},${tUit});`,
          `tl.to("${id}-flits",{opacity:0,duration:0.5},${round(tUit + 0.06)});`,
          `tl.fromTo("${id}-icoon",{scale:0,rotation:0},{scale:1,duration:0.4,ease:"back.out(2.4)"},${tUit});`,
        );
    }
  }

  if (s.type === "vraag") {
    if (s.code) inkomend(`${id}-code`, t0 + 0.2, "{opacity:0,x:-40}");
    inkomend(`${id}-vraag`, t0 + 0.35);
    (s.keuzes ?? []).forEach((_, k) => inkomend(`${id}-k${k}`, t0 + 0.6 + k * 0.15, "{opacity:0,x:30}"));
    const denk = s.denktijd ?? DENKTIJD, n = Math.ceil(denk), tStil = p.stil, tOnthul = round(tStil + denk);
    a.push(
      `tl.fromTo("${id}-timer",{opacity:0,scale:0.6},{opacity:1,scale:1,duration:0.4,ease:"back.out(2)",immediateRender:false},${round(tStil - 0.3)});`,
      `tl.fromTo("${id}-ring",{strokeDashoffset:0},{strokeDashoffset:1,autoRound:false,duration:${round(denk)},ease:"none",immediateRender:false},${tStil});`,
    );
    for (let k = n; k >= 1; k--) {
      a.push(`tl.fromTo("${id}-c${k}",{opacity:0},{opacity:1,duration:0.01,immediateRender:false},${k === n ? round(tStil - 0.3) : round(tStil + ((n - k) * denk) / n)});`);
      if (k > 1) a.push(`tl.fromTo("${id}-c${k}",{opacity:1},{opacity:0,duration:0.01,immediateRender:false},${round(tStil + ((n - k + 1) * denk) / n)});`);
    }
    a.push(`tl.fromTo("${id}-timer",{opacity:1,scale:1},{opacity:0,scale:0.6,duration:0.25,ease:"power1.in",immediateRender:false},${tOnthul});`);
    (s.keuzes ?? []).forEach((_, k) => {
      if (k === s.juist)
        a.push(
          `tl.fromTo("${id}-k${k}-aan",{opacity:0},{opacity:1,duration:0.3,immediateRender:false},${tOnthul});`,
          `tl.fromTo("${id}-k${k}",{scale:1},{keyframes:{scale:[1,1.05,1]},duration:0.45,ease:"none",immediateRender:false},${tOnthul});`,
          `tl.fromTo("${id}-ok",{opacity:0,scale:0.3,rotation:-30},{opacity:1,scale:1,rotation:0,duration:0.45,ease:"back.out(2.4)",immediateRender:false},${round(tOnthul + 0.1)});`,
        );
      else if (s.juist !== undefined) a.push(`tl.fromTo("${id}-k${k}",{opacity:1},{opacity:0.35,duration:0.4,immediateRender:false},${tOnthul});`);
    });
    a.push(`tl.fromTo("${id}-antw",{opacity:0,y:30,scale:0.9},{opacity:1,y:0,scale:1,duration:0.5,ease:"back.out(1.8)"},${round(tOnthul + 0.2)});`);
  }

  // Eigen scène: een functie (tl, t0, id) met je eigen tweens, als tekst in de pagina gezet.
  if (s.type === "eigen" && s.anim) a.push(`(${s.anim.toString()})(tl, ${t0}, "${id}");`);
  return a;
}

/* ---------------- controle ---------------- */
let vorigeRegels = null;
clip.scenes.forEach((s, i) => {
  if (s.type === "code") {
    for (const [k, n] of (s.notities ?? []).entries()) {
      if (n.regel < 1 || n.regel > s.regels.length) waarschuw(i, `notitie ${k + 1} wijst naar regel ${n.regel}, de code heeft ${s.regels.length} regels`);
      else if (n.token && !s.regels[n.regel - 1].includes(n.token)) waarschuw(i, `notitie ${k + 1}: "${n.token}" staat niet in regel ${n.regel}`);
      if (woorden(n.tekst) > 15) waarschuw(i, `notitie ${k + 1} is langer dan vijftien woorden`);
    }
    if ((s.notities ?? []).length > 4) waarschuw(i, "meer dan vier notities: ze passen niet naast de code");
    if (rijen(s).zichtbaar > 21) waarschuw(i, `${rijen(s).zichtbaar} zichtbare regels: klap methoden in (inklappen) of splits de scène`);
    if (s.fout && !s.uitvoer) waarschuw(i, "een fout zonder uitvoer: zet de foutmelding in uitvoer");
    if (s.vanVorige && !vorigeRegels) waarschuw(i, "vanVorige, maar er is geen vorige code");
    vorigeRegels = s.regels;
  }
  if (s.type === "vraag") {
    if (s.keuzes && (s.juist === undefined || !s.keuzes[s.juist])) waarschuw(i, "keuzes zonder geldig juist antwoord (juist is 0-gebaseerd)");
    if (s.keuzes && s.keuzes.length > 4) waarschuw(i, "hoogstens vier keuzes");
    if (s.code?.regels) vorigeRegels = s.code.regels;
  }
});

/* ---------------- pagina's ---------------- */
const scenesHtml = plannen.map(sceneHtml).join("\n");
const anim = plannen.flatMap(sceneAnimatie);
anim.push(`tl.fromTo("#vg-vul",{scaleX:0},{scaleX:1,duration:${totaal},ease:"none"},0);`);
const codeOpHalte = (p, halte) => {
  if (p.s.type === "code") return p.s.regels.filter((_, j) => p.typ.some((r) => r.regel === j + 1 && (r.meteen || r.start <= halte))).join("\n") || undefined;
  return p.s.code?.regels?.join("\n") || undefined;
};
const spelerData = {
  titel: clip.titel,
  scenes: clip.scenes.map((s) => String(s.titel ?? s.notities?.[0]?.tekst ?? s.vraag ?? s.punten?.[0]?.tekst ?? s.punten?.[0] ?? s.type).replace(/\*\*/g, "")),
  stappen: plannen.flatMap((p) =>
    p.stappen.map((x) => ({
      ...x,
      scene: p.i,
      code: codeOpHalte(p, x.halte),
      ...(x.soort === "vraag" ? { vraag: { keuzes: (p.s.keuzes ?? []).map((k) => k.replace(/\*\*/g, "")), juist: p.s.juist } } : {}),
    })),
  ),
};
const json = (x) => JSON.stringify(x).replace(/</g, "\\u003c");

function pagina(speler) {
  return `<!doctype html>
<html lang="${e(clip.taal ?? "nl")}"${speler ? ' class="speler"' : ""}>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="${speler ? "width=device-width, initial-scale=1" : "width=1920, height=1080"}" />
<title>${e(clip.titel)}</title>
<link rel="stylesheet" href="motor.css" />
<link rel="stylesheet" href="thema.css" />${speler ? '\n<link rel="stylesheet" href="speler.css" />' : ""}
<script src="gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${totaal}" data-width="1920" data-height="1080">
${scenesHtml}
<div id="voortgang" class="clip voortgang" data-start="0" data-duration="${totaal}" data-track-index="2"><div class="vg-spoor"><div class="vg-vul" id="vg-vul"></div></div></div>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
${anim.join("\n")}
tl.set({}, {}, ${totaal});
window.__timelines["main"] = tl;${speler ? `\nwindow.__speler = ${json(spelerData)};` : ""}
</script>${speler ? '\n<script src="speler.js"></script>' : ""}
</body>
</html>
`;
}

fs.writeFileSync(path.join(MAP, "index.html"), pagina(false));
const uit = path.join(MAP, "speler");
fs.rmSync(uit, { recursive: true, force: true });
fs.mkdirSync(uit, { recursive: true });
fs.writeFileSync(path.join(uit, "index.html"), pagina(true));
for (const f of ["motor.css", "thema.css", "speler.css", "speler.js", "gsap.min.js", ...(clip.bestanden ?? [])]) {
  const van = path.join(MAP, f);
  if (!fs.existsSync(van)) {
    waarschuwingen.push(`${f} ontbreekt (gsap.min.js: eerst npm run klaar)`);
    continue;
  }
  fs.cpSync(van, path.join(uit, f), { recursive: true });
}

const stappen = spelerData.stappen.length;
console.log(`${clip.scenes.length} scènes, ${stappen} stappen, mp4 ${Math.round(totaal)} s. index.html (render) en speler/ geschreven.`);
for (const w of waarschuwingen) console.log(`  let op: ${w}`);
