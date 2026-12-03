// Maakt het muziekje onder de promoclip: zelf gegenereerd, dus geen rechten van iemand anders.
// Rustige popakkoorden (C, Am, F, G) met een zachte pad, een getokkeld arpeggio, een zachte kick en een
// shaker. Gebruik: node scripts/muziek.mjs <seconden> public/muziek.wav
import { writeFileSync } from "node:fs";

const duur = Number(process.argv[2] ?? 30);
const uit = process.argv[3] ?? "public/muziek.wav";
const SR = 44100;
const N = Math.round(duur * SR);
const L = new Float32Array(N);
const R = new Float32Array(N);

const bpm = 96;
const tel = 60 / bpm; // een tel in seconden
const maat = tel * 4;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Akkoorden als midi-noten (C4 = 60)
const AKKOORDEN = [
  [48, 60, 64, 67], // C
  [45, 57, 60, 64], // Am
  [41, 57, 60, 65], // F
  [43, 59, 62, 67], // G
];

const voeg = (i, l, r) => {
  if (i >= 0 && i < N) {
    L[i] += l;
    R[i] += r;
  }
};

// Zachte pad: per akkoord, met een trage aanzet en uitklank
const maten = Math.ceil(duur / maat);
for (let m = 0; m < maten; m++) {
  const akk = AKKOORDEN[m % 4];
  const start = m * maat;
  const lengte = maat + 0.6;
  for (const [k, noot] of akk.entries()) {
    const f = hz(noot);
    const pan = (k / (akk.length - 1)) * 0.6 + 0.2;
    for (let s = 0; s < lengte * SR; s++) {
      const t = s / SR;
      const env = Math.min(1, t / 0.5) * Math.min(1, Math.max(0, (lengte - t) / 0.6));
      const v =
        (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 2.003 * t) + 0.12 * Math.sin(2 * Math.PI * f * 3 * t)) *
        env *
        (k === 0 ? 0.07 : 0.045);
      voeg(Math.round((start + t) * SR), v * (1 - pan), v * pan);
    }
  }
}

// Getokkeld arpeggio in achtsten, vanaf de tweede maat
const ARP = [0, 1, 2, 3, 2, 1, 2, 3];
for (let m = 1; m < maten; m++) {
  const akk = AKKOORDEN[m % 4];
  for (let a = 0; a < 8; a++) {
    const start = m * maat + a * (tel / 2);
    const f = hz(akk[ARP[a] === 0 ? 1 : ARP[a]] + 12);
    const pan = a % 2 ? 0.35 : 0.65;
    for (let s = 0; s < 0.9 * SR; s++) {
      const t = s / SR;
      const env = Math.exp(-t * 6) * Math.min(1, t / 0.004);
      const v = (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(2 * Math.PI * f * 2 * t)) * env * 0.06;
      voeg(Math.round((start + t) * SR), v * (1 - pan), v * pan);
    }
  }
}

// Zachte kick op tel 1 en 3, vanaf de derde maat
for (let m = 2; m < maten; m++) {
  for (const b of [0, 2]) {
    const start = m * maat + b * tel;
    let fase = 0;
    for (let s = 0; s < 0.35 * SR; s++) {
      const t = s / SR;
      const f = 45 + 90 * Math.exp(-t * 30);
      fase += (2 * Math.PI * f) / SR;
      const v = Math.sin(fase) * Math.exp(-t * 9) * 0.22;
      voeg(Math.round((start + t) * SR), v, v);
    }
  }
}

// Shaker op de tussentellen, vanaf de vijfde maat (vaste ruis, elke render dezelfde)
let zaad = 12345;
const ruis = () => {
  zaad = (zaad * 1103515245 + 12345) & 0x7fffffff;
  return zaad / 0x3fffffff - 1;
};
for (let m = 4; m < maten; m++) {
  for (let b = 0; b < 4; b++) {
    const start = m * maat + b * tel + tel / 2;
    let vorig = 0;
    for (let s = 0; s < 0.08 * SR; s++) {
      const t = s / SR;
      const r = ruis();
      const hoog = r - vorig; // eenvoudige hoogdoorlaat
      vorig = r;
      const v = hoog * Math.exp(-t * 60) * 0.03;
      voeg(Math.round((start + t) * SR), v * 0.8, v);
    }
  }
}

// Fade in en uit, normaliseren
let piek = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const g = Math.min(1, t / 0.4) * Math.min(1, (duur - t) / 2.5);
  L[i] *= g;
  R[i] *= g;
  piek = Math.max(piek, Math.abs(L[i]), Math.abs(R[i]));
}
const schaal = 0.7 / piek;

const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + N * 4, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * schaal)) * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * schaal)) * 32767), 46 + i * 4);
}
writeFileSync(uit, buf);
console.log(`${uit}: ${duur} s`);
