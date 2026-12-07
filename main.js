// ============================================================
//  Logica della pagina — i contenuti stanno in data.js
// ============================================================
const $ = (id) => document.getElementById(id);
const pad = (n) => String(n + 1).padStart(2, "0");

// ---------- Lingua ----------
// Ordine: ?lang=en nell'URL → scelta salvata → italiano
const LANGS = ["it", "en"];
let lang = "it";
try {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const saved = localStorage.getItem("lang");
  lang = LANGS.includes(fromUrl) ? fromUrl : LANGS.includes(saved) ? saved : "it";
} catch (e) { /* storage non disponibile: resta l'italiano */ }

// Restituisce il testo nella lingua corrente (o il valore così com'è se non è bilingue)
const t = (v) => (v && typeof v === "object" && "it" in v ? v[lang] : v);

// ---------- Illustrazioni pixel ----------
function pixelSvg(rows) {
  const w = rows[0].length, h = rows.length;
  let rects = "";
  rows.forEach((row, y) => {
    // unisce i pixel adiacenti di una riga in un solo rettangolo
    row.replace(/#+/g, (run, x) => { rects += `<rect x="${x}" y="${y}" width="${run.length}" height="1"/>`; return run; });
  });
  return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" style="--cols:${w}">${rects}</svg>`;
}
document.querySelectorAll("[data-pixel]").forEach(el => {
  el.innerHTML = pixelSvg(PIXEL_ART[el.dataset.pixel]);
});

// ---------- Stelline sparse nel footer ----------
// Colori della sfumatura della hero, un po' più intensi perché si vedano sul bianco.
// Le posizioni sono "casuali" ma sempre uguali a ogni visita.
(function footerStars() {
  const box = $("footer-stars");
  const colors = ["#c3adf7", "#f5b3d9", "#a6e6cc", "#a9d3f5", "#efe08a", "#b5dfbd", "#b3c1f7", "#ebbbeb"];
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const COUNT = 46;
  let html = "";
  for (let i = 0; i < COUNT; i++) {
    // distribuite in colonne per non ammassarsi, con un po' di scarto
    const x = 2 + ((i + rand() * 0.9) / COUNT) * 96;
    const y = 6 + rand() * 82;
    const size = 12 + Math.round(rand() * 26);
    const rot = Math.round(rand() * 72 - 36);
    const delay = (rand() * -4).toFixed(2);
    html += `<span style="left:${x.toFixed(2)}%;top:${y.toFixed(1)}%;font-size:${size}px;color:${colors[i % colors.length]};--r:${rot}deg;animation-delay:${delay}s">★</span>`;
  }
  box.innerHTML = html;
})();

// ---------- Foto sul nome ----------
const photoWrap = document.querySelector(".hero__photo");
const photo = $("hero-photo");
photo.addEventListener("load", () => photoWrap.classList.remove("is-missing"));
photo.addEventListener("error", () => photoWrap.classList.add("is-missing"));
photoWrap.classList.add("is-missing");
photo.src = PHOTO;

// ---------- Gradiente sopra la scritta introduttiva ----------
// Macchie di colore tenue che inseguono il mouse una dietro l'altra, come una scia.
(function heroGlow() {
  const glow = $("hero-glow"), intro = $("hero-intro");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduce) { glow.remove(); return; }

  // colori presi dalle immagini di riferimento, molto chiari
  const colors = ["#d4c2fa", "#f9c6e3", "#bdeedb", "#bfe0f8", "#f6eeb0", "#c9e8cf", "#c6d1fa", "#f2cdf2"];
  const blobs = colors.map((c, i) => {
    const el = document.createElement("span");
    el.style.setProperty("--c", c);
    el.style.setProperty("--s", (150 + (i % 3) * 40) + "px");
    glow.appendChild(el);
    return { el, x: 0, y: 0, phase: i * 0.8 };
  });

  let tx = 0, ty = 0, running = false, active = false;
  function place(e) {
    const r = glow.getBoundingClientRect();
    tx = e.clientX - r.left; ty = e.clientY - r.top;
  }
  function frame(time) {
    let px = tx, py = ty;
    blobs.forEach((b, i) => {
      b.x += (px - b.x) * (i === 0 ? 0.22 : 0.3);
      b.y += (py - b.y) * (i === 0 ? 0.22 : 0.3);
      const wob = Math.sin(time / 900 + b.phase);
      const ox = Math.cos(time / 1300 + b.phase) * 18, oy = wob * 14;
      b.el.style.transform = `translate(${b.x + ox}px, ${b.y + oy}px) scale(${1 + wob * 0.08})`;
      px = b.x; py = b.y;
    });
    if (active || getComputedStyle(glow).opacity > 0.01) requestAnimationFrame(frame);
    else running = false;
  }
  intro.addEventListener("pointerenter", (e) => {
    place(e);
    if (!glow.classList.contains("is-on") && !running) blobs.forEach(b => { b.x = tx; b.y = ty; });
    active = true; glow.classList.add("is-on");
    if (!running) { running = true; requestAnimationFrame(frame); }
  });
  intro.addEventListener("pointermove", place);
  intro.addEventListener("pointerleave", () => { active = false; glow.classList.remove("is-on"); });
})();

// ---------- "More about me": apre e chiude la sezione su di me ----------
const about = $("about");
const moreBtn = $("hero-more");
function setAbout(open) {
  about.classList.toggle("is-open", open);
  moreBtn.setAttribute("aria-expanded", String(open));
  // la barra di scorrimento si aggiorna mentre la sezione si apre o si chiude
  setTimeout(() => updatePageScrollbar(), 560);
}
moreBtn.addEventListener("click", () => setAbout(!about.classList.contains("is-open")));
// i vecchi link a #info aprono direttamente la sezione
if (location.hash === "#info") setAbout(true);

// ---------- Contatti ----------
// Sul sito online: se il PDF del CV non è stato caricato, la riga del CV non compare
let cvMissing = false;
if (location.protocol.startsWith("http")) {
  fetch(SITE.cv.url, { method: "HEAD" })
    .then(r => { if (!r.ok) { cvMissing = true; renderContacts(); } })
    .catch(() => {});
}

function renderContacts() {
  const contacts = [
    { label: "Email", value: SITE.email, href: "mailto:" + SITE.email },
    { label: "LinkedIn", value: SITE.linkedin.label, href: SITE.linkedin.url },
    cvMissing ? null : { label: "CV", value: t(SITE.cv.label), href: SITE.cv.url },
  ].filter(Boolean);
  const external = (href) => /^https?:|\.pdf$/i.test(href);
  $("contacts").innerHTML = contacts.map(c => `
    <a class="contact-row" href="${c.href}" ${external(c.href) ? 'target="_blank" rel="noopener noreferrer"' : ""}>
      <span class="contact-row__star" aria-hidden="true">★</span>
      <span class="eyebrow">${c.label}</span>
      <span class="contact-row__value">${c.value}</span>
    </a>`).join("");
}

// ---------- Schede progetto ----------
// Proporzione della copertina: "16 / 9" → 1.78 (se manca, 4:3)
const coverRatio = (p) => {
  const [w, h] = String(p.cover || "4 / 3").split("/").map(Number);
  return w / h || 4 / 3;
};

// Numero di colonne in base alla larghezza dello schermo
const columnCount = () => (innerWidth >= 1024 ? 3 : innerWidth >= 720 ? 2 : 1);

// Divide i progetti, in ordine, in colonne di altezza il più possibile simile.
// Le colonne sono fisse: passare col mouse o caricare un'immagine non sposta più le schede.
function splitIntoColumns(items, cols) {
  const h = items.map(p => 1 / coverRatio(p) + 0.42);   // altezza stimata: immagine + testo
  let best = null;
  (function search(start, left, groups) {
    if (left === 1) {
      const all = [...groups, [start, items.length]];
      const max = Math.max(...all.map(([a, b]) => h.slice(a, b).reduce((s, x) => s + x, 0)));
      if (!best || max < best.max) best = { max, all };
      return;
    }
    for (let end = start + 1; end <= items.length - left + 1; end++) search(end, left - 1, [...groups, [start, end]]);
  })(0, Math.min(cols, items.length), []);
  return best.all;
}

function cardHtml(p, i) {
  const poster = p.images.flat().find(s => !/\.mp4$/i.test(s));
  return `
    <a class="card" href="#${p.slug}">
      <div class="card__frame" style="aspect-ratio:${p.cover || "4 / 3"}">
        ${media(p.images[0], `class="card__thumb" loading="lazy" poster="${poster}"`)}
      </div>
      <div class="card__body">
        <header class="card__heading">
          <h2 class="card__title">${p.title}</h2>
          <span class="chip-tag">${p.chip}</span>
        </header>
        <p class="card__description">${t(p.oneliner)}</p>
        <div class="card__meta"><div class="card__meta-inner">
          ${p.tags.map(tag => `<span>${tag}</span>`).join("")}${p.year ? `<span>${p.year}</span>` : ""}
        </div></div>
      </div>
    </a>`;
}

let gridCols = 0;
function renderProjects() {
  gridCols = columnCount();
  $("lavori").innerHTML = splitIntoColumns(PROJECTS, gridCols)
    .map(([a, b]) => `<div class="projects-col">${PROJECTS.slice(a, b).map((p, k) => cardHtml(p, a + k)).join("")}</div>`)
    .join("");
  // i video delle copertine girano solo quando sono visibili
  $("lavori").querySelectorAll("video").forEach(v => videoWatcher && videoWatcher.observe(v));
}

const videoWatcher = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.2 })
  : null;

// Mentre si scorre, le schede ignorano il mouse (niente lampeggi); tornano attive appena ci si ferma
let scrollTimer;
window.addEventListener("scroll", () => {
  document.body.classList.add("is-scrolling");
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => document.body.classList.remove("is-scrolling"), 160);
}, { passive: true });

// Ridisegna la griglia solo quando cambia il numero di colonne
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { if (columnCount() !== gridCols) renderProjects(); }, 150);
});

// ---------- Rendering di tutti i testi nella lingua corrente ----------
// La prima parte di ogni voce (prima della virgola o del trattino) va in grassetto: "Politecnico di Milano", "Italiano"…
const boldLead = (text) => {
  const m = String(text).match(/^(.+?)(, | — )([\s\S]*)$/);
  return m ? `<strong>${m[1]}</strong>${m[2]}${m[3]}` : text;
};
const rows = (list) => list.map(r => `<li class="list__row"><span>${boldLead(t(r.role))}</span><span class="list__year">${t(r.year)}</span></li>`).join("");

function render() {
  document.documentElement.lang = lang;
  document.querySelector('meta[name="description"]').content = t(UI.description);

  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(UI[el.dataset.i18n]); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(UI[el.dataset.i18nAria])); });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

  $("hero-greet").textContent = t(SITE.hero.greet);
  $("hero-text").textContent = t(SITE.hero.text);
  $("hero-cta").textContent = t(SITE.hero.cta);

  $("bio").innerHTML = t(SITE.bio).map(p => `<p>${p}</p>`).join("");
  $("work").innerHTML = rows(SITE.work);
  $("education").innerHTML = rows(SITE.education);
  $("skills").innerHTML = SITE.skills.map(s => `<li>${s}</li>`).join("");
  $("languages").innerHTML = t(SITE.languages).map(l => `<li class="list__row"><span>${boldLead(l)}</span></li>`).join("");
  $("copy").textContent = `© ${new Date().getFullYear()} ${SITE.name}`;

  renderContacts();
  renderProjects();
  if (current >= 0) fillCase(current);
  else document.title = `${SITE.name} — Portfolio`;
}

function setLang(next) {
  if (next === lang || !LANGS.includes(next)) return;
  lang = next;
  try { localStorage.setItem("lang", lang); } catch (e) {}
  // aggiorna ?lang= nell'URL, così il link condiviso apre la lingua giusta
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
  render();
  requestAnimationFrame(updatePageScrollbar);
}
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

// ---------- Pannello progetto ----------
const overlay = $("cs-overlay");
const content = $("cs-content");
let current = -1, lastFocus = null;

// Le tre voci della pagina di progetto
const STORY = ["problem", "process", "result"];
const hasStory = (p) => STORY.every(k => p[k]);

// Un'immagine/video, oppure una riga di immagini affiancate
const mediaItem = (item, lazy = true) => Array.isArray(item)
  ? `<div class="cs-row">${item.map(src => media(src, lazy ? 'loading="lazy"' : "")).join("")}</div>`
  : media(item, lazy ? 'loading="lazy"' : "");

// Testo con paragrafi separati da una riga vuota
function setParagraphs(el, text) {
  el.replaceChildren(...String(text || "").split(/\n\s*\n/).map(txt => {
    const para = document.createElement("p");
    para.textContent = txt.trim();
    return para;
  }));
}

// Costruisce il contenuto: copertina, Il problema, immagine, Il processo, immagine, Il risultato, altre immagini.
// Un progetto senza le tre voci (es. Help Furaha) ha un unico testo sotto la copertina.
function buildCaseBody(p) {
  const items = p.images;
  const block = (id) => `<section class="cs-block" id="cs-sec-${id}"><h3 class="eyebrow cs-block__title"></h3><div class="cs-block__text"></div></section>`;
  let html = mediaItem(items[0], false), rest;
  if (hasStory(p)) {
    // le immagini tra i tre testi si caricano subito: così le tre voci portano al punto giusto
    STORY.forEach((k, n) => {
      html += block(k);
      if (n < 2 && items[n + 1]) html += mediaItem(items[n + 1], false);
    });
    rest = items.slice(3);
  } else {
    html += block("info");
    rest = items.slice(1);
  }
  html += `<div class="cs-gallery">${rest.map(item => mediaItem(item)).join("")}</div>`;
  content.innerHTML = html;
}

// Testi del pannello nella lingua corrente (richiamata anche quando si cambia lingua)
function fillCase(i) {
  const p = PROJECTS[i];
  $("cs-title").textContent = p.title;
  $("cs-oneliner").textContent = t(p.oneliner);

  const story = hasStory(p);
  $("cs-nav").hidden = !story;
  $("cs-nav").innerHTML = story
    ? STORY.map(k => `<button type="button" class="cs-nav__item" data-target="${k}"><span>${t(UI[k])}</span><span class="star" aria-hidden="true">★</span></button>`).join("")
    : "";

  const facts = [[UI.year, p.year], [UI.field, p.tags.join(", ")], [UI.course, t(p.course)], [UI.team, t(p.team)]].filter(([, v]) => v);
  $("cs-facts").innerHTML = facts.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join("");

  (story ? STORY : ["info"]).forEach(k => {
    const sec = $("cs-sec-" + k);
    if (!sec) return;
    sec.querySelector(".cs-block__title").textContent = story ? t(UI[k]) : "";
    sec.querySelector(".cs-block__title").hidden = !story;
    setParagraphs(sec.querySelector(".cs-block__text"), t(story ? p[k] : p.info));
  });
  document.title = `${p.title} — ${SITE.name}`;
  requestAnimationFrame(updateScrollbar);
}

// Cliccando una delle tre voci, il contenuto scorre fino al testo corrispondente
$("cs-nav").addEventListener("click", (e) => {
  const item = e.target.closest("[data-target]");
  const sec = item && $("cs-sec-" + item.dataset.target);
  if (!sec) return;
  content.scrollTo({ top: sec.offsetTop - 16, behavior: "smooth" });
  // se nel frattempo un'immagine finisce di caricare e sposta il testo, corregge la posizione
  setTimeout(() => {
    if (Math.abs(content.scrollTop - (sec.offsetTop - 16)) > 4) content.scrollTo({ top: sec.offsetTop - 16, behavior: "smooth" });
  }, 700);
});

// ---------- Barre di scorrimento: linea sottile grigia + quadratino blu ----------
// Usata sia per la pagina principale sia per il pannello del progetto.
// track/thumb: la linea e il quadratino; box: l'elemento che scorre; source: dove ascoltare lo scorrimento.
function makeScrollbar(track, thumb, box, source) {
  const update = () => {
    const max = box.scrollHeight - box.clientHeight;
    track.hidden = max <= 1;
    if (max <= 1) return;
    const room = track.clientHeight - thumb.offsetHeight;
    thumb.style.transform = `translateY(${(box.scrollTop / max) * room}px)`;
  };
  source.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  // le immagini caricate allungano il contenuto: ricalcola
  (source === window ? document : source).addEventListener("load", update, true);

  // Trascinare il quadratino o cliccare sulla linea fa scorrere il contenuto
  const toPointer = (e) => {
    const r = track.getBoundingClientRect();
    const half = thumb.offsetHeight / 2;
    const ratio = Math.min(1, Math.max(0, (e.clientY - r.top - half) / (r.height - 2 * half)));
    box.scrollTop = ratio * (box.scrollHeight - box.clientHeight);
  };
  track.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    track.setPointerCapture(e.pointerId);
    track.classList.add("is-dragging");
    document.documentElement.classList.add("is-dragging-scroll");
    toPointer(e);
    const move = (ev) => toPointer(ev);
    const up = () => {
      track.classList.remove("is-dragging");
      document.documentElement.classList.remove("is-dragging-scroll");
      track.removeEventListener("pointermove", move);
      track.removeEventListener("pointerup", up);
      track.removeEventListener("pointercancel", up);
    };
    track.addEventListener("pointermove", move);
    track.addEventListener("pointerup", up);
    track.addEventListener("pointercancel", up);
  });
  update();
  return update;
}

const updateScrollbar = makeScrollbar($("cs-scroll"), $("cs-scroll-thumb"), content, content);
const updatePageScrollbar = makeScrollbar($("page-scroll"), $("page-scroll-thumb"), document.scrollingElement || document.documentElement, window);

function openCase(i) {
  const p = PROJECTS[i];
  if (!p) return;
  current = i;
  buildCaseBody(p);
  fillCase(i);
  content.scrollTop = 0;

  if (!overlay.classList.contains("is-open")) {
    lastFocus = document.activeElement;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    $("cs-close").focus();
  }
  requestAnimationFrame(updateScrollbar);
}

function closeCase() {
  if (!overlay.classList.contains("is-open")) return;
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  document.title = `${SITE.name} — Portfolio`;
  current = -1;
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  setTimeout(() => { if (current < 0) content.innerHTML = ""; }, 400);
  if (lastFocus) lastFocus.focus();
}

const go = (step) => {
  const n = (current + step + PROJECTS.length) % PROJECTS.length;
  history.replaceState(null, "", "#" + PROJECTS[n].slug);
  openCase(n);
};

// Il pannello segue l'hash (#revera ecc.), così i link ai progetti sono condivisibili
function fromHash() {
  const slug = decodeURIComponent(location.hash.slice(1));
  const i = PROJECTS.findIndex(p => p.slug === slug);
  if (i >= 0) openCase(i); else closeCase();
}

$("cs-close").addEventListener("click", closeCase);
$("cs-prev").addEventListener("click", () => go(-1));
$("cs-next").addEventListener("click", () => go(1));
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeCase(); });
window.addEventListener("keydown", (e) => {
  if (current < 0) return;
  if (e.key === "Escape") closeCase();
  if (e.key === "ArrowRight") go(1);
  if (e.key === "ArrowLeft") go(-1);
});
window.addEventListener("hashchange", fromHash);

render();
fromHash();
requestAnimationFrame(updatePageScrollbar);
