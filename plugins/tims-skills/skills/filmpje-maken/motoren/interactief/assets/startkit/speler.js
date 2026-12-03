/*
 * Speler voor een interactieve kennisclip: speelt de compositie af zoals een video, zonder geluid, en
 * stopt altijd bij een vraag. Bij een meerkeuzevraag kiest de student zelf; pas na het juiste antwoord gaat de clip
 * verder. Wie stap voor stap wil (in de klas), springt met vorige en volgende van halte naar halte.
 * Elke stap loopt van `begin` tot `halte` (dan staat alles in beeld), daarna volgt de leestijd tot `volgende`.
 * Komt enkel in de preview (?speler=1) en in de export, nooit in de render. Zie docs/voorstel-stappenmodel.md.
 */
(function () {
  const tl = window.__timelines && window.__timelines.main;
  const sp = window.__speler;
  if (!tl || !sp || !sp.stappen.length) return;
  const stappen = sp.stappen;
  const n = stappen.length;
  const einde = stappen[n - 1].volgende;
  const root = document.getElementById("root");
  const timed = [].slice.call(document.querySelectorAll("[data-start]")).filter((el) => el !== root && el.tagName !== "AUDIO");
  const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LETTERS = "ABCD";

  /* ---------- opbouw: bühne met de compositie, balk met knoppen, lijst met scènes ---------- */
  const el = (tag, attrs, tekst) => {
    const x = document.createElement(tag);
    for (const k in attrs || {}) x.setAttribute(k, attrs[k]);
    if (tekst) x.textContent = tekst;
    return x;
  };
  const buhne = el("div", { class: "sp-buhne", role: "region", "aria-label": sp.titel });
  root.parentNode.insertBefore(buhne, root);
  buhne.appendChild(root);
  // Voortgang van de huidige stap onderaan het beeld: zo zie je dat de clip loopt, ook als er even niets beweegt.
  const stapBalk = el("div", { class: "sp-stapbalk", "aria-hidden": "true" });
  const stapVul = el("div", { class: "sp-stapvul" });
  stapBalk.appendChild(stapVul);
  buhne.appendChild(stapBalk);

  // Keuzes van een vraag: verschijnen boven de balk zolang de vraag openstaat.
  const antwoorden = el("div", { class: "sp-antwoorden", role: "group", "aria-label": "Kies je antwoord", hidden: "" });
  document.body.appendChild(antwoorden);

  const balk = el("div", { class: "sp-balk" });
  const knop = (id, tekst, label, extra) => {
    const b = el("button", Object.assign({ type: "button", id, "aria-label": label }, extra || {}));
    b.innerHTML = tekst;
    balk.appendChild(b);
    return b;
  };
  const vorigeKnop = knop("sp-vorige", "⏮", "Vorige stap");
  const speelKnop = knop("sp-speel", "", "Speel", { class: "hoofd" });
  const volgendeKnop = knop("sp-volgende", "⏭", "Volgende stap");
  const teller = el("span", { class: "sp-teller", "aria-live": "polite" });
  balk.appendChild(teller);
  const voortgang = el("div", { class: "sp-voortgang", "aria-hidden": "true" });
  const vul = el("div", { class: "sp-vul" });
  voortgang.appendChild(vul);
  balk.appendChild(voortgang);
  const lijstKnop = knop("sp-scenes", "☰<span class=\"sp-lang\"> Scènes</span>", "Lijst met scènes", { "aria-expanded": "false", "aria-controls": "sp-lijst" });
  const kopieerKnop = knop("sp-kopieer", "⧉<span class=\"sp-lang\"> Kopieer de code</span>", "Kopieer de code tot hier");
  const kanScherm = Boolean(document.documentElement.requestFullscreen);
  const schermKnop = kanScherm ? knop("sp-scherm", "⛶", "Volledig scherm") : null;
  document.body.appendChild(balk);

  const lijst = el("div", { class: "sp-lijst", id: "sp-lijst", hidden: "" });
  const ol = el("ol");
  const sceneKnoppen = sp.scenes.map((label, i) => {
    const li = el("li");
    const b = el("button", { type: "button" }, `${i + 1}. ${label}`);
    b.addEventListener("click", () => {
      sluitLijst();
      const k = stappen.findIndex((s) => s.scene === i);
      if (k >= 0) gaNaar(k, true);
    });
    li.appendChild(b);
    ol.appendChild(li);
    return b;
  });
  lijst.appendChild(ol);
  document.body.appendChild(lijst);

  /* ---------- schalen: 1920x1080 in het beschikbare vlak, gecentreerd ---------- */
  function schaal() {
    const r = buhne.getBoundingClientRect();
    const s = Math.min(r.width / 1920, r.height / 1080);
    root.style.transform = `translate(${(r.width - 1920 * s) / 2}px, ${(r.height - 1080 * s) / 2}px) scale(${s})`;
  }
  window.addEventListener("resize", schaal);

  /* ---------- tijdlijn ---------- */
  let k = 0; // de huidige stap
  let t = 0;
  let doel = null; // tot waar de tijdlijn nu speelt
  let spelend = false; // doorspelen (zoals een video) of enkel tot de halte van de stap
  let vorigeNu = 0;
  let raf = 0;
  let open = -1; // de stap met een vraag die op een antwoord wacht
  const beantwoord = new Set();

  function zet(tt) {
    t = tt;
    tl.seek(t, false);
    for (const x of timed) {
      const s = parseFloat(x.dataset.start);
      const d = parseFloat(x.dataset.duration);
      x.style.visibility = t >= s && t < s + d ? "visible" : "hidden";
    }
  }
  /** De stap waarin tijd tt valt. */
  const stapOp = (tt) => {
    let m = 0;
    while (m < n - 1 && stappen[m + 1].begin <= tt + 1e-6) m++;
    return m;
  };
  /** Waar doorspelen stopt: de halte van de eerstvolgende vraag zonder antwoord, of het einde. */
  function stopVanaf(m) {
    for (let j = m; j < n; j++) if (stappen[j].soort === "vraag" && !beantwoord.has(j) && stappen[j].halte > t + 1e-6) return { t: stappen[j].halte, vraag: j };
    return { t: einde, vraag: -1 };
  }
  function lus(nu) {
    if (doel === null) return;
    const nt = Math.min(doel, t + (nu - vorigeNu) / 1000);
    vorigeNu = nu;
    zet(nt);
    const m = stapOp(t);
    if (m !== k) (k = m), toonStap();
    toonLoop();
    if (nt >= doel) return aangekomen();
    raf = requestAnimationFrame(lus);
  }
  function speelTot(tot) {
    cancelAnimationFrame(raf);
    doel = tot;
    vorigeNu = performance.now();
    raf = requestAnimationFrame(lus);
    toon();
  }
  function stop() {
    doel = null;
    cancelAnimationFrame(raf);
  }
  /** Het doel is bereikt: een vraag gaat open, of de clip is (voorlopig) uit. */
  function aangekomen() {
    doel = null;
    const stap = stappen[k];
    if (stap.soort === "vraag" && !beantwoord.has(k) && t >= stap.halte - 1e-6) openVraag(k);
    else if (t >= einde - 1e-6) spelend = false;
    toon();
  }

  /** Doorspelen vanaf nu, tot de volgende vraag of het einde. */
  function speel() {
    if (open >= 0) return kiesFocus();
    if (t >= einde - 1e-6) zet(0), (k = 0);
    spelend = true;
    speelTot(stopVanaf(k).t);
  }
  function pauze() {
    spelend = false;
    stop();
    toon();
  }
  /** Naar stap m: met animatie (van begin tot halte, of verder als er doorgespeeld wordt) of meteen de eindstand. */
  function gaNaar(m, spelen) {
    stop();
    sluitVraag();
    k = Math.max(0, Math.min(n - 1, m));
    if (spelen && (spelend || !rustig)) {
      zet(stappen[k].begin);
      speelTot(spelend ? stopVanaf(k).t : stappen[k].halte);
    } else {
      zet(stappen[k].halte);
      aangekomen();
    }
    toonStap();
  }
  function volgende() {
    if (open >= 0) return kiesFocus();
    // Tijdens een animatie in stapmodus: meteen naar het einde van de stap.
    if (doel !== null && !spelend && t < stappen[k].halte) {
      stop();
      zet(stappen[k].halte);
      aangekomen();
    } else if (k < n - 1) gaNaar(k + 1, true);
  }
  function vorige() {
    gaNaar(k - 1, false);
  }

  /* ---------- vragen: de clip wacht op een antwoord ---------- */
  const keuzeEl = (i, j) => document.getElementById(`s${i}-k${j}`);
  function openVraag(m) {
    const v = stappen[m].vraag;
    // `spelend` blijft staan: na het antwoord speelt de clip verder als ze aan het spelen was.
    open = m;
    antwoorden.innerHTML = "";
    if (v && v.keuzes.length && v.juist !== undefined) {
      antwoorden.appendChild(el("span", { class: "sp-vraagtekst" }, "Kies je antwoord:"));
      v.keuzes.forEach((tekst, j) => {
        const b = el("button", { type: "button", "aria-label": `${LETTERS[j]}: ${tekst}` });
        b.innerHTML = `<b>${LETTERS[j]}</b> <span>${tekst.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c])}</span>`;
        b.addEventListener("click", () => kies(j));
        antwoorden.appendChild(b);
        const x = keuzeEl(stappen[m].scene, j);
        if (x) x.classList.add("sp-kiesbaar");
      });
    } else {
      // Een open vraag zonder keuzes: de student denkt na en vraagt zelf het antwoord.
      antwoorden.appendChild(el("span", { class: "sp-vraagtekst" }, "Denk even na."));
      const b = el("button", { type: "button", class: "hoofd" }, "Toon het antwoord");
      b.addEventListener("click", () => beantwoordt());
      antwoorden.appendChild(b);
    }
    antwoorden.appendChild(el("span", { class: "sp-melding", "aria-live": "assertive" }));
    antwoorden.hidden = false;
    schaal();
  }
  function sluitVraag() {
    if (open < 0) return;
    document.querySelectorAll(".sp-kiesbaar, .sp-fout").forEach((x) => x.classList.remove("sp-kiesbaar", "sp-fout"));
    open = -1;
    antwoorden.hidden = true;
    antwoorden.innerHTML = "";
    schaal();
  }
  function kies(j) {
    if (open < 0) return;
    const stap = stappen[open];
    const x = keuzeEl(stap.scene, j);
    const knopJ = antwoorden.querySelectorAll("button")[j];
    if (j === stap.vraag.juist) return beantwoordt();
    // Fout: die keuze wordt rood en kan niet meer; de student probeert opnieuw.
    if (x) x.classList.remove("sp-fout"), void x.offsetWidth, x.classList.add("sp-fout");
    if (knopJ) (knopJ.disabled = true), knopJ.classList.add("fout");
    antwoorden.querySelector(".sp-melding").textContent = "Nog niet. Probeer opnieuw.";
  }
  /** Na het juiste antwoord (of "Toon het antwoord"): de antwoordstap speelt, en de clip gaat verder als ze speelde. */
  function beantwoordt() {
    const m = open;
    beantwoord.add(m);
    sluitVraag();
    if (m + 1 < n) gaNaar(m + 1, true);
  }
  function kiesFocus() {
    const b = antwoorden.querySelector("button:not(:disabled)");
    if (b) b.focus();
  }
  // Ook op het beeld zelf kiezen: een klik op een keuze van de vraag die openstaat.
  buhne.addEventListener("click", (e) => {
    if (!lijst.hidden) return sluitLijst();
    if (open >= 0) {
      const v = stappen[open].vraag;
      const hit = v && v.keuzes.findIndex((_, j) => keuzeEl(stappen[open].scene, j)?.contains(e.target));
      if (hit >= 0) kies(hit);
      return;
    }
    spelend ? pauze() : speel();
  });

  /* ---------- knoppen bijwerken ---------- */
  function toonStap() {
    const stap = stappen[k];
    teller.textContent = `Stap ${k + 1} van ${n}`;
    kopieerKnop.hidden = !stap.code;
    sceneKnoppen.forEach((b, i) => b.setAttribute("aria-current", i === stap.scene ? "step" : "false"));
    try {
      history.replaceState(null, "", `#stap${k + 1}`);
    } catch (e) {}
  }
  function toon() {
    vul.style.width = `${(Math.min(t, einde) / einde) * 100}%`;
    const uit = t >= einde - 1e-6 && doel === null;
    const label = open >= 0 ? "Kies eerst een antwoord" : spelend ? "Pauze" : uit ? "Opnieuw" : "Speel";
    speelKnop.innerHTML = open >= 0 ? "?" : spelend ? "❚❚<span class=\"sp-lang\"> Pauze</span>" : uit ? "↺<span class=\"sp-lang\"> Opnieuw</span>" : "▶<span class=\"sp-lang\"> Speel</span>";
    speelKnop.setAttribute("aria-label", label);
    speelKnop.disabled = open >= 0;
    vorigeKnop.disabled = k === 0;
    volgendeKnop.disabled = open >= 0 || (k === n - 1 && doel === null);
    toonLoop();
  }
  /**
   * Speelt de clip door, dan loopt de stap zichtbaar: een balkje onder het beeld en de knop "Volgende stap" lopen vol
   * van het begin van de stap tot de volgende, ook tijdens de leestijd waarin er niets beweegt.
   */
  function toonLoop() {
    const loopt = spelend && doel !== null;
    document.documentElement.classList.toggle("sp-speelt", loopt);
    const s = stappen[k];
    const f = loopt ? Math.max(0, Math.min(1, (t - s.begin) / Math.max(1e-6, s.volgende - s.begin))) : 0;
    const p = `${(f * 100).toFixed(2)}%`;
    stapVul.style.width = p;
    volgendeKnop.style.setProperty("--vul", p);
  }

  /* ---------- kopiëren: de volledige code die nu in beeld staat ---------- */
  function kopieer() {
    const code = stappen[k].code;
    if (!code) return;
    const gelukt = () => {
      kopieerKnop.classList.add("gelukt");
      kopieerKnop.setAttribute("aria-label", "Gekopieerd");
      setTimeout(() => {
        kopieerKnop.classList.remove("gelukt");
        kopieerKnop.setAttribute("aria-label", "Kopieer de code tot hier");
      }, 1600);
    };
    // Terugval voor file:// en oudere browsers: een tijdelijk tekstvak.
    const oud = () => {
      const ta = el("textarea", { readonly: "", "aria-hidden": "true" });
      ta.value = code;
      ta.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand("copy")) gelukt();
      } catch (e) {}
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(code).then(gelukt, oud);
    else oud();
  }

  function scherm() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  }
  function sluitLijst() {
    lijst.hidden = true;
    lijstKnop.setAttribute("aria-expanded", "false");
  }

  /* ---------- bediening: knoppen, toetsen en vegen ---------- */
  speelKnop.addEventListener("click", () => (spelend ? pauze() : speel()));
  volgendeKnop.addEventListener("click", volgende);
  vorigeKnop.addEventListener("click", vorige);
  kopieerKnop.addEventListener("click", kopieer);
  if (schermKnop) schermKnop.addEventListener("click", scherm);
  lijstKnop.addEventListener("click", () => {
    const toe = lijst.hidden;
    lijst.hidden = !toe;
    lijstKnop.setAttribute("aria-expanded", String(toe));
    if (toe) (sceneKnoppen[stappen[k].scene] || sceneKnoppen[0]).focus();
  });
  let veegX = null;
  buhne.addEventListener("touchstart", (e) => (veegX = e.touches[0].clientX), { passive: true });
  buhne.addEventListener("touchend", (e) => {
    if (veegX === null) return;
    const dx = e.changedTouches[0].clientX - veegX;
    veegX = null;
    if (Math.abs(dx) < 50) return;
    e.preventDefault(); // geen klik meer na een veeg
    if (dx < 0) volgende();
    else vorige();
  });
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    // Een knop met focus reageert zelf al op spatie en Enter.
    const opKnop = e.target instanceof HTMLButtonElement;
    const keuze = open >= 0 && stappen[open].vraag ? "abcd1234".indexOf(e.key.toLowerCase()) % 4 : -1;
    if (e.key === "Escape" && !lijst.hidden) return sluitLijst(), lijstKnop.focus();
    if (keuze >= 0 && keuze < stappen[open].vraag.keuzes.length) kies(keuze);
    else if (!opKnop && (e.key === " " || e.key === "k" || e.key === "K")) spelend ? pauze() : speel();
    else if (e.key === "ArrowRight" || e.key === "PageDown") volgende();
    else if (e.key === "ArrowLeft" || e.key === "PageUp") vorige();
    else if (e.key === "Home") gaNaar(0, false);
    else if (e.key === "End") gaNaar(n - 1, false);
    else if ((e.key === "f" || e.key === "F") && schermKnop) scherm();
    else return;
    e.preventDefault();
  });

  // Start: een link naar een stap (#stap5) toont die stap; anders staat het eerste beeld klaar om te spelen.
  schaal();
  const m = /^#stap(\d+)$/.exec(location.hash);
  gaNaar(m ? Number(m[1]) - 1 : 0, false);
})();
