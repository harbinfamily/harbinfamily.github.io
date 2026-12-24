/* Everything shown about each person is in people.js. This file draws it. */
const $ = s => document.querySelector(s), P = PEOPLE;
const PLACES = { md: "Maryland", nc: "North Carolina", sc: "South Carolina", ga: "Georgia", pa: "Pennsylvania", it: "Italy", ie: "Ireland", in: "Indiana", none: "Not shown" };
/* Relationship to Jeremy, worked out from the parents */
const ROOT = "jeremy", GENDEPTH = { [ROOT]: 0 }, REL = { [ROOT]: "The tree starts with Jeremy", lily: "Jeremy’s wife", jbuckley: "Lily’s father", helene: "Lily’s mother" };
(function up(id, d) {
  [["father", "father"], ["mother", "mother"]].forEach(([key, word]) => {
    const a = P[id][key]; if (!a) return;
    GENDEPTH[a] = d; REL[a] = "Jeremy’s " + (d === 1 ? "" : d === 2 ? "grand" : d === 3 ? "great-grand" : `${d - 2}${d === 4 ? "nd" : d === 5 ? "rd" : "th"} great-grand`) + word;
    up(a, d + 1);
  });
})(ROOT, 1);
/* Layout: columns run oldest (0) to youngest (10), and each family is packed as close together as it will go.
   To add someone, add them to people.js and link them as father or mother; brothers and sisters go in UNDER. */
const W = 158, GAP = 24, H = 46, S = 25, X0 = 4, LAST = 10;
const UNDER = { john4: ["wben","wiley","jrich","thomasf","berry"], charles: ["cwilliam","amanda","ann","george","alexander","minerva","johnr"],
  jamesf: ["laura","lillie","fanny","edward","melvin","ollie"], annie: ["mildred","jamesb","margaretta","lilly","otis","myrtis","maryagnes"],
  marion: ["curtisjr","maurice","maryv","travis"], barry: ["gary"], riley: ["edriley"] };
const BELOW = { maryann: "nancy", william: "mary9", jeremy: "lily" }; // full-size cards kept under another
const SPOTS = [], STACKS = [];
(function layout() {
  const near = (id, col) => {
    const p = P[id], kin = [[p.father, "f"], [p.mother, "m"]].filter(q => q[0]).map(q => near(q[0], col - 1));
    let at = 0, set = { spots: [], stacks: [], top: {}, bottom: {} };
    if (kin.length) {
      const [f, m] = kin; set = f; at = f.at;
      if (m) {
        const d = Math.max(...Object.keys(m.top).filter(c => c in f.bottom).map(c => f.bottom[c] + (+c === col - 1 ? 6 : 12) - m.top[c]));
        m.spots.forEach(s => set.spots.push([s[0], s[1], s[2] + d])); m.stacks.forEach(s => set.stacks.push([s[0], s[1] + d, s[2]]));
        for (const c in m.top) { set.top[c] ??= m.top[c] + d; set.bottom[c] = m.bottom[c] + d; }
        // sit nearer the husband or wife, so couples stay close
        const child = Object.values(P).find(q => q.father === id || q.mother === id), t = !child || !child.mother || !child.father ? .5 : child.father === id ? .85 : .15;
        at = f.at + (m.at + d - f.at) * t;
      }
    }
    let end = at + H; set.spots.push([id, col, at]);
    if (UNDER[id]) { set.stacks.push([col, end + 2, UNDER[id]]); end += 2 + UNDER[id].length * S; }
    if (BELOW[id]) { set.spots.push([BELOW[id], col, end + 6]); end += 6 + H; }
    set.top[col] = at; set.bottom[col] = end; set.at = at; return set;
  };
  const all = near(ROOT, LAST), up = 20 - Math.min(...Object.values(all.top));
  all.spots.forEach(s => SPOTS.push([s[0], s[1], s[2] + up])); all.stacks.forEach(s => STACKS.push([s[0], s[1] + up, s[2]]));
  const y = SPOTS.find(s => s[0] === "lily")[2]; SPOTS.push(["jbuckley", LAST + 1, y - 26], ["helene", LAST + 1, y + 26]); // Lily’s parents sit to her right
})();
/* List view: one section per generation */
const depth = id => GENDEPTH[id] ?? (P[id].father in GENDEPTH ? GENDEPTH[P[id].father] - 1 : { lily: 0, jbuckley: 1, helene: 1, nancy: GENDEPTH.john4, mary9: GENDEPTH.william }[id]);
const GENS = ["Jeremy and Lily", "Parents and uncle", "Grandparents and their brothers and sisters", "Great-grandparents and their brothers and sisters",
  "2nd great-grandparents and their brothers and sisters", "3rd great-grandparents and their brothers and sisters", "4th great-grandparents", "Earlier generations"]
  .map((t, i, all) => [t, [...SPOTS.map(s => s[0]), ...STACKS.flatMap(s => s[2])].filter(id => Math.min(depth(id), all.length - 1) === i)
    .sort((a, b) => depth(a) - depth(b))]);
const COLS = 12, TW = X0 * 2 + COLS * W + (COLS - 1) * GAP, TH = Math.max(...SPOTS.map(s => s[2] + H), ...STACKS.map(s => s[1] + s[2].length * S)) + 12;
const view = $("#view"), svg = $("#lines"), tip = $("#tip"), box = $("#box"), body = document.body, SVG = "http://www.w3.org/2000/svg";
const full = p => [p.first, p.last].filter(Boolean).join(" ");
const short = y => y.replace("about ", "c. ");
const years = p => p.by && /^\d{4}$/.test(p.dy) ? `${short(p.by)}–${p.dy}` : p.living && !p.by ? "living" : p.by ? `b. ${short(p.by)}` : p.dy ? `d. ${p.dy}` : "";
const dates = p => p.living ? (p.by ? [["Born", p.by]] : []) : [["Born", p.born], ["Died", p.died]];
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const initials = p => p.first[0] + (p.last ? p.last[0] : "");

/* One soft colour for each of Jeremy's grandparents and everyone behind them */
const SIDE = { [ROOT]: "root", lily: "lily", jbuckley: "lily", helene: "lily" };
const SIDES = { marion: "harbin", mildredm: "milner", urbano: "principe", dorothy: "buckles" };
const paint = (id, c) => { SIDE[id] = c; [P[id].father, P[id].mother].forEach(k => k && paint(k, c)); };
Object.entries(SIDES).forEach(([id, c]) => paint(id, c)); SIDE.barry = "harbin"; SIDE.donna = "principe";
const side = id => SIDE[id] || SIDE[P[id].father] || SIDE[(P[id].spouses || [])[0]] || "harbin";
const tint = id => `--s:var(--${side(id)});--p:var(--${P[id].place || "none"})`;
const label = (el, id) => { el.dataset.id = id; el.style.cssText += tint(id); el.setAttribute("aria-label", `${full(P[id])}, ${years(P[id]) || "dates not known"}`); };
const face = id => `<i class="face" data-id="${id}" style="${tint(id)}" aria-hidden="true">${esc(initials(P[id]))}</i>`;

/* The two drawings share one set of move and zoom controls. pos holds each person's box, in the drawing's own units. */
const V = { fan: { el: $("#fan"), pos: {}, nodes: {} }, tree: { el: $("#tree"), pos: {}, nodes: {}, w: TW, h: TH }, places: { el: $("#places"), pos: {}, nodes: {}, w: MAP.w, h: MAP.h } };
const drawn = () => now === "fan" || now === "tree" || now === "places";
let now = "fan", chosen = null;

/* Fan: Jeremy in the middle, each ring one generation further back. A family gets room for the number of lines it holds. */
const FROM = 191, SPAN = 202, RINGS = [0, 84, 152, 226, 330, 434, 538, 642, 724, 806, 888, 970];
const CX = 984, CY = 660;
(function fan() {
  const v = V.fan, pen = document.createElement("canvas").getContext("2d"), s = document.createElementNS(SVG, "svg");
  Object.assign(v, { w: CX + 660, h: CY + 160 }); s.setAttribute("width", v.w); s.setAttribute("height", v.h);
  const at = (r, a) => [CX + r * Math.cos(a * Math.PI / 180), CY - r * Math.sin(a * Math.PI / 180)];
  const weight = (id, d) => { const kin = [P[id].father, P[id].mother].filter(Boolean); return kin.length ? kin.reduce((n, q) => n + weight(q, d + 1), 0) : 1 + Math.max(0, 6 - d) * .3; };
  const wide = (t, size, f) => { pen.font = `${size}px ${f}`; return pen.measureText(t).width; };
  const SERIF = '"Newsreader",Georgia,serif', SANS = '"Inter",system-ui,sans-serif', turn = a => { a = ((a % 180) + 180) % 180; return a > 90 ? a - 180 : a; };
  const cells = [];
  function words(id, r0, r1, a0, a1) { // the biggest, most level way to set the name inside the cell
    const p = P[id], name = `${p.tree || p.first.replace(/ ?“.*?”/, "")} ${p.last || ""}`.trim().split(" "), yr = years(p), tan = Math.tan(Math.min(a0 - a1, 170) / 2 * Math.PI / 180), rm = (r0 + r1) / 2, mid = (a0 + a1) / 2;
    let best = null; const breaks = [[name.join(" ")]];
    for (let i = 1; i < name.length; i++) { breaks.push([name.slice(0, i).join(" "), name.slice(i).join(" ")]); for (let j = i + 1; j < name.length; j++) breaks.push([name.slice(0, i).join(" "), name.slice(i, j).join(" "), name.slice(j).join(" ")]); }
    for (const along of [true, false]) for (const lines of breaks) for (const y of yr ? [yr, ""] : [""]) for (let z = 17; z >= 8; z -= .5) {
      const h = lines.length * z * 1.08 + (y ? z * 1.05 : 0), w = Math.max(...lines.map(l => wide(l, z, SERIF)), y ? wide(y, z * .72, SANS) : 0) + 6;
      const ok = along ? rm - h / 2 > r0 + 2 && w < 2 * (rm - h / 2) * tan - 4 && Math.hypot(w / 2, rm + h / 2) < r1 - 2 : w < r1 - r0 - 8 && h < 2 * (r0 + 4) * tan - 3;
      if (!ok) continue;
      const rot = turn(along ? 90 - mid : -mid), score = z - Math.abs(rot) / 22 - (yr && !y ? 3 : 0) - lines.length * .4 - Math.max(0, 11 - z) * 2;
      if (!best || score > best.score) best = { score, rot, z, h, lines, y };
      break;
    }
    if (!best) return "";
    const [x, y] = at(rm, mid), { z } = best; let t = -best.h / 2 + z * .82;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${best.rot.toFixed(1)})">${best.lines.map(l => { const o = `<text y="${t.toFixed(1)}" font-size="${z}">${esc(l)}</text>`; t += z * 1.08; return o; }).join("")}${best.y ? `<text class="y" y="${(t - z * .06).toFixed(1)}" font-size="${(z * .72).toFixed(1)}">${esc(best.y)}</text>` : ""}</g>`;
  }
  function cell(id, d, a0, a1, r0 = RINGS[d], r1 = RINGS[d + 1]) {
    const g = document.createElementNS(SVG, "g"), big = a0 - a1 > 180 ? 1 : 0, q = (r, a) => at(r, a).map(n => n.toFixed(1)).join(" ");
    g.setAttribute("class", "cell"); g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); label(g, id);
    g.style.setProperty("--o", Math.max(.46, 1 - Math.max(0, d - 1) * .085));
    g.innerHTML = `<path d="M${q(r0, a0)}L${q(r1, a0)}A${r1} ${r1} 0 ${big} 1 ${q(r1, a1)}L${q(r0, a1)}${r0 ? `A${r0} ${r0} 0 ${big} 0 ${q(r0, a0)}` : ""}Z"/><g class="t"></g>`;
    const [mx, my] = at((r0 + r1) / 2, (a0 + a1) / 2), m = Math.min(r1 - r0, 130);
    v.pos[id] = { x: mx - m / 2, y: my - m / 2, w: m, h: m }; v.nodes[id] = g; s.append(g);
    cells.push([g, id, r0 || 1, r1, a0, a1]);
  }
  (function ring(id, d, a0, a1) {
    if (d) cell(id, d, a0, a1);
    const kin = [P[id].father, P[id].mother].filter(Boolean), sum = kin.reduce((n, q) => n + weight(q, d + 1), 0); let a = a0;
    kin.forEach(q => { const b = a - (a0 - a1) * weight(q, d + 1) / sum; ring(q, d + 1, a, b); a = b; });
    if (SIDES[id]) v.tags = (v.tags || "") + (([x, y]) => `<text class="tag" x="${x}" y="${y + 22}">${P[id].last}</text>`)(at(400, (a0 + a1) / 2));
  })(ROOT, 0, FROM, FROM - SPAN);
  cell(ROOT, 0, 180, 0); cell("lily", 0, 360, 180);
  cell("jbuckley", 1, 270, 222); cell("helene", 1, 318, 270);
  s.insertAdjacentHTML("beforeend", v.tags); v.el.append(s);
  const write = () => cells.forEach(([g, ...c]) => g.lastElementChild.innerHTML = words(...c));
  write(); if (document.fonts) Promise.all([document.fonts.load("16px Newsreader"), document.fonts.load("12px Inter")]).then(write, () => {});
})();

/* Tree: cards in columns, with brothers and sisters */
function card(id, sib) {
  const p = P[id], b = document.createElement("button");
  b.className = "p" + (sib ? " sib" : ""); label(b, id);
  b.innerHTML = sib ? `<b>${esc(p.tree || p.first)}</b><span>${short(p.by)}${/^\d{4}$/.test(p.dy) ? "–" + p.dy : ""}</span>`
    : `<b>${esc(p.tree || p.first)}</b><span>${esc([p.last, years(p)].filter(Boolean).join(", "))}</span>`;
  return b;
}
function place(id, col, y, h, sib) {
  const b = card(id, sib), x = X0 + col * (W + GAP);
  Object.assign(b.style, { left: x + "px", top: y + "px", width: W + "px", height: h + "px" });
  V.tree.pos[id] = { x, y, w: W, h }; V.tree.nodes[id] = b; V.tree.el.append(b);
}
SPOTS.forEach(([id, c, y]) => place(id, c, y, H));
STACKS.forEach(([c, y, ids]) => ids.forEach((id, i) => place(id, c, y + i * S, S - 2, true)));
Object.assign(V.tree.el.style, { width: TW + "px", height: TH + "px" });
const edges = {}, child = {};
Object.entries(P).forEach(([id, p]) => { if (p.kind === "line") [p.father, p.mother].forEach(k => {
  if (!k) return; child[k] = id;
  const a = V.tree.pos[k], b = V.tree.pos[id], flip = a.x > b.x, x1 = flip ? a.x : a.x + W, y1 = a.y + H / 2, x2 = flip ? b.x + W : b.x, y2 = b.y + H / 2, m = (x1 + x2) / 2;
  const r = Math.min(7, Math.abs(y2 - y1) / 2), v = Math.sign(y2 - y1), h = Math.sign(x2 - x1), e = document.createElementNS(SVG, "path");
  e.setAttribute("d", r ? `M${x1} ${y1}H${m - r * h}Q${m} ${y1} ${m} ${y1 + r * v}V${y2 - r * v}Q${m} ${y2} ${m + r * h} ${y2}H${x2}` : `M${x1} ${y1}H${x2}`); svg.append(e); edges[k] = e;
}); });

/* Highlight the line from a person down to Jeremy: while pointing, or while their panel is open */
function trace(id) {
  id = id || chosen;
  Object.values(V).forEach(({ el, nodes }) => {
    el.querySelectorAll(".on,.sel").forEach(e => e.classList.remove("on", "sel"));
    let at = id && (P[id].kind === "line" ? id : P[id].kind === "sib" ? P[id].father : null);
    el.classList.toggle("tracing", !!id && !!(nodes[id] || at));
    if (id && nodes[id]) nodes[id].classList.add("on");
    if (chosen && nodes[chosen]) nodes[chosen].classList.add("sel");
    while (at) { nodes[at]?.classList.add("on"); if (el === V.tree.el) edges[at]?.classList.add("on"); at = child[at]; }
  });
}
function showTip(b, ev) {
  const p = P[b.dataset.id], d = dates(p);
  tip.innerHTML = `<b>${esc(full(p))}</b>${d.length ? `<span>${d.map(d => `${d[0]}: ${esc(d[1])}`).join("<br>")}</span>` : ""}<p>${esc(p.brief)}</p>`;
  tip.hidden = false;
  const c = b.getBoundingClientRect(), r = b.classList.contains("cell") && ev ? { left: ev.clientX + 14, bottom: ev.clientY + 10, top: ev.clientY - 6 } : c, t = tip.getBoundingClientRect();
  tip.style.left = Math.max(8, Math.min(innerWidth - t.width - 8, r.left)) + "px";
  tip.style.top = (r.bottom + 8 + t.height < innerHeight ? r.bottom + 8 : Math.max(8, r.top - t.height - 8)) + "px";
}
const hideTip = () => { tip.hidden = true; trace(null); };
const main = $("main");
main.addEventListener("pointerover", e => {
  if (e.pointerType === "touch" || drag) return;
  const dot = e.target.closest("[data-dot]"); if (dot) return dotTip(dot);
  const b = e.target.closest("[data-id]"); if (!b || far()) return hideTip();
  showTip(b, e); if (view.contains(b)) trace(b.dataset.id);
});
main.addEventListener("pointerleave", hideTip);
view.addEventListener("focusin", e => { const b = e.target.closest("[data-id]"); if (b && b.matches(":focus-visible")) { reveal(b.dataset.id); trace(b.dataset.id); } });

/* Panel with the full story */
const link = id => `<button data-go="${id}">${face(id)}${esc(full(P[id]))}<small>${esc(years(P[id]))}</small></button>`;
let back = null;
function panel(id) { // slide the panel in, for a person or (with no id) a place
  if (!box.classList.contains("open")) back = document.activeElement;
  chosen = id || null; hideTip(); box.inert = false; box.classList.add("open"); body.classList.add("reading"); box.scrollTop = 0; box.focus({ preventScroll: true });
}
const CLOSE = `<button class="x" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>`;
function open(id) {
  const p = P[id], fam = [];
  if (p.father || p.mother) fam.push(["Parents", [p.father, p.mother].filter(Boolean)]);
  if (p.spouses) fam.push([p.spouses.length > 1 ? "Marriages" : p.sex === "f" ? "Husband" : "Wife", p.spouses]);
  const kin = Object.keys(P), kids = kin.filter(k => P[k].father === id || P[k].mother === id);
  const sibs = p.father ? kin.filter(k => k !== id && P[k].father === p.father) : [];
  const age = k => +(P[k].by.match(/\d{4}/) || [0])[0], sort = a => a.sort((x, y) => age(x) - age(y));
  if (kids.length) fam.push([kids.length > 1 ? "Children" : "Child", sort(kids)]);
  if (sibs.length) fam.push(["Brothers and sisters", sort(sibs)]);
  const signin = p.records.some(r => r[1].includes("familysearch"));
  box.innerHTML = `${CLOSE}<div class="in">
    <div class="top">${face(id)}<div><h2 id="box-name">${esc(full(p))}</h2><p class="rel">${esc(REL[id] || p.brief)}</p></div></div>
    <div class="acts"><button class="show" data-show="${id}">Show in tree</button>${EVENTS.some(e => e.id === id && e.spot) ? `<button class="show" data-map="${id}">Show on map</button>` : ""}</div>
    <dl>${dates(p).map(d => `<dt>${d[0]}</dt><dd>${esc(d[1])}</dd>`).join("")}</dl>
    ${p.intro || (REL[id] && !p.facts.length && !p.living) ? `<p>${esc(p.intro || p.brief)}</p>` : ""}
    ${p.facts.length ? `<h3>Life</h3><ol class="life">${p.facts.map(f => `<li><b>${f[0]}</b>${esc(f[1])}</li>`).join("")}</ol>` : ""}
    ${fam.length ? `<h3>Family</h3><dl class="fam">${fam.map(f => `<dt>${f[0]}</dt><dd>${f[1].map(link).join("")}</dd>`).join("")}</dl>` : ""}
    ${p.records.length ? `<h3>Records</h3><ul class="recs">${p.records.map(r => `<li><a href="${esc(r[1])}" target="_blank" rel="noopener">${esc(r[0])}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 13l6-6M8 7h5v5"/></svg></a></li>`).join("")}</ul>${signin ? `<p class="note">FamilySearch records need a free FamilySearch account to open.</p>` : ""}` : ""}</div>`;
  panel(id); if (now === "places") only(id); else if (drawn()) reveal(id);
  history.replaceState(null, "", "#" + id);
}
function shut() {
  if (!box.classList.contains("open")) return;
  chosen = null; spotOpen = null; box.classList.remove("open"); box.inert = true; body.classList.remove("reading"); hideTip(); if (now === "places") { who = null; plot(); }
  history.replaceState(null, "", location.pathname + location.search); back?.focus?.({ preventScroll: true });
}
box.addEventListener("click", e => {
  const go = e.target.closest("[data-go]"), at = e.target.closest("[data-show]"), map = e.target.closest("[data-map]");
  if (go) open(go.dataset.go);
  else if (map) { const id = map.dataset.map; if (small()) shut(); if (now !== "places") show("places"); only(id); }
  else if (at) { // brothers, sisters and second wives are only on the Tree view
    const id = at.dataset.show; if (!V[now]?.nodes[id]) show(V.fan.nodes[id] ? "fan" : "tree");
    if (small()) { shut(); reveal(id, true); chosen = null; trace(id); } else reveal(id, true);
  } else if (e.target.closest(".x")) shut();
});
addEventListener("keydown", e => {
  if (e.key === "Escape" && !e.target.closest(".search")) shut();
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#q").focus(); }
  const c = e.target.closest?.(".cell"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(c.dataset.id); }
});

/* Every dated event: births and deaths from people.js, plus each life fact */
const EVENTS = [], LAST_YEAR = 2024;
const BROAD = /^(Georgia|South Carolina|North Carolina|Italy|Ireland|Indiana|Alabama|Pennsylvania)$/;
const spotOf = text => Object.keys(SPOTS_AT).find(s => text.endsWith(`${SPOTS_AT[s][0]}, ${SPOTS_AT[s][1]}`));
Object.entries(P).forEach(([id, p]) => {
  if (p.living) return; // living people keep to a name and birth year
  const add = (text, year, spot, kind, extra) => year && EVENTS.push({ id, text, year: +year, when: extra || year, spot, kind });
  [["Born", p.born, p.by], ["Died", p.died, p.dy]].forEach(([word, full, y]) => {
    const n = (full.match(/\d{4}/) || [])[0]; if (!n || /^After/.test(full)) return;
    const said = kind => p.facts.some(f => f[0] === n && f[1].startsWith(kind)); if (word === "Died" && said("Died")) return; // the fact says it better
    const place = full.split(", ").slice(1).join(", "), broad = BROAD.test(place) ? place : "";
    add(`${word} ${full.replace(/^(About|Between)/, w => w.toLowerCase())}.`, n, spotOf(full), word, short(y || n)); if (broad) EVENTS[EVENTS.length - 1].broad = broad;
  });
  p.facts.forEach((f, i) => { const n = (f[0].match(/\d{4}/) || [])[0]; add(f[1], n, WHERE[id]?.[i], /^Married/.test(f[1]) ? "Married" : /^(Buried|Borrowed)/.test(f[1]) ? "After" : "Life", f[0]); });
});
EVENTS.push({ id: "nathaniel", text: "The family moved from Maryland to the Pendleton District of South Carolina in the 1790s.", year: 1790, when: "1790s", spot: "pendletonsc", kind: "Life" });
const RANK = { Born: 0, Life: 1, Married: 1, Died: 2, After: 3 };
EVENTS.sort((a, b) => a.year - b.year || RANK[a.kind] - RANK[b.kind]);

/* Places */
const canvas = $("#places canvas"), ctx = canvas.getContext("2d"), dots = $("#dots"), SHAPES = {}, XY = {};
["land", "us", "states", "counties"].forEach(s => SHAPES[s] = new Path2D(MAP[s]));
const merc = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 1800 / Math.PI, TOPY = merc(62);
const toXY = (lat, lon) => [(lon + 130) * 10, TOPY - merc(lat)];
Object.entries(SPOTS_AT).forEach(([s, v]) => { XY[s] = toXY(v[2], v[3]); if (!EVENTS.some(e => e.spot === s)) v.unused = true; });
const STATES = [["Georgia", 32.75, -83.45], ["South Carolina", 33.95, -80.95], ["North Carolina", 35.55, -79.2], ["Alabama", 32.8, -86.8], ["Virginia", 37.5, -78.6], ["Maryland", 39.3, -76.75], ["Pennsylvania", 40.8, -77.7], ["Tennessee", 35.85, -86.4], ["Florida", 28.6, -81.7], ["Indiana", 39.9, -86.2], ["Kentucky", 37.5, -85.2], ["Ohio", 40.3, -82.8], ["West Virginia", 38.7, -80.7], ["New York", 42.9, -75.6]].map(([n, a, b]) => [n, ...toXY(a, b)]);
const MOVES = []; // a person's next recorded place, when it is somewhere new
Object.keys(P).forEach(id => { let last = null; EVENTS.forEach(e => { if (e.id !== id || !e.spot || e.kind === "After") return; if (last && last !== e.spot) MOVES.push({ id, a: last, b: e.spot, year: e.year }); last = e.spot; }); });
const INK = { harbin: "#9a7a3e", milner: "#4f9457", principe: "#4b86a5", buckles: "#b26a68", lily: "#7a6aa5", root: "#666" };
const AREAS = { us: () => Object.keys(SPOTS_AT).filter(s => SPOTS_AT[s][1] !== "Italy" && !SPOTS_AT[s].unused), Georgia: () => Object.keys(SPOTS_AT).filter(s => SPOTS_AT[s][1] === "Georgia" && !SPOTS_AT[s].unused), Italy: () => ["troia", "molise"] };
let year = LAST_YEAR, who = null, spotOpen = null, seen = null, anim = 0, playing = 0, groups = [], home = {};
const live = e => e.year <= year && (!who || e.id === who), recent = e => year >= LAST_YEAR || e.year > year - 10;

function area(list, glide) { // frame these places in the space the controls and panel leave free
  const xs = list.map(s => XY[s][0]), ys = list.map(s => XY[s][1]), s = small();
  const l = s ? 40 : 70, r = innerWidth - (s ? 40 : (box.classList.contains("open") ? 540 : 70)), t = s ? 150 : 110, b = innerHeight - (s ? 200 : 130);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  k = Math.min(70, (r - l) / Math.max(x1 - x0, .1), (b - t) / Math.max(y1 - y0, .1)); if (list.length < 3) k = Math.min(k, 34);
  x = (l + r) / 2 - (x0 + x1) / 2 * k; y = (t + b) / 2 - (y0 + y1) / 2 * k; drawMap(glide);
}
function only(id) { // one person's places
  who = id; plot(); const list = [...new Set(EVENTS.filter(e => e.id === id && e.spot).map(e => e.spot))];
  if (list.length) area(list, true); else drawMap();
}
function drawMap(glide) {
  const m = 120; x = Math.min(innerWidth - m, Math.max(m - MAP.w * k, x)); y = Math.min(innerHeight - m, Math.max(m - MAP.h * k, y));
  $("#pct").textContent = k < 10 ? k.toFixed(1) + "×" : Math.round(k) + "×";
  cancelAnimationFrame(anim); const to = { x, y, k };
  if (!glide || !seen || matchMedia("(prefers-reduced-motion:reduce)").matches) return paintMap(to);
  const from = seen, t0 = performance.now(), cx = innerWidth / 2, cy = innerHeight / 2;
  const mid = q => [(cx - q.x) / q.k, (cy - q.y) / q.k], a = mid(from), b = mid(to), f = to.k / from.k;
  (function step(t) {
    const u = Math.min(1, Math.max(0, (t - t0) / 650)), e = 1 - (1 - u) ** 3; if (u >= 1) return paintMap(to);
    const kk = from.k * f ** e, g = Math.abs(f - 1) < .01 ? e : (1 - f ** -e) / (1 - 1 / f); // pan in step with the zoom
    paintMap({ k: kk, x: cx - (a[0] + (b[0] - a[0]) * g) * kk, y: cy - (a[1] + (b[1] - a[1]) * g) * kk }); anim = requestAnimationFrame(step);
  })(t0);
}
function paintMap(q, fresh) {
  const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1);
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
  const again = fresh || !seen || seen.k !== q.k; seen = q;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#e1eaea"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(d * q.k, 0, 0, d * q.k, d * q.x, d * q.y); ctx.lineJoin = "round";
  const stroke = (s, c, n) => { ctx.strokeStyle = c; ctx.lineWidth = n / q.k; ctx.stroke(SHAPES[s]); };
  ctx.fillStyle = "#fafaf5"; ctx.fill(SHAPES.land); ctx.fill(SHAPES.us); stroke("land", "#d3dad4", .8); stroke("us", "#c9d2cc", .8);
  if (q.k > 9) stroke("counties", "#e6e9e0", .8); stroke("states", "#cbd2c8", 1);
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.textAlign = "center";
  if (q.k > 9 && q.k < 60) { ctx.fillStyle = "#a3aa9c"; ctx.font = `italic ${Math.min(26, 12 + q.k * .22)}px Newsreader,Georgia,serif`; STATES.forEach(([n, a, b]) => ctx.fillText(n, a * q.k + q.x, b * q.k + q.y)); }
  ctx.lineCap = "round"; if (again) putDots(q.k);
  MOVES.forEach(m => {
    if (m.year > year || (who && m.id !== who)) return;
    const ga = home[m.a], gb = home[m.b]; if (!ga || !gb || ga === gb) return;
    const ax = ga.x + q.x, ay = ga.y + q.y, bx = gb.x + q.x, by = gb.y + q.y, len = Math.hypot(bx - ax, by - ay); if (len < 12) return;
    ctx.globalAlpha = who ? .95 : year >= LAST_YEAR ? .38 : m.year > year - 10 ? .95 : .16; ctx.strokeStyle = INK[side(m.id)]; ctx.lineWidth = who ? 2.2 : 1.6;
    const mx = (ax + bx) / 2 + (by - ay) * .16, my = (ay + by) / 2 - (bx - ax) * .16; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my, bx, by); ctx.stroke();
    if (who || (year < LAST_YEAR && m.year > year - 10)) { // arrowhead part-way along
      const u = .56, v = 1 - u, px = v * v * ax + 2 * v * u * mx + u * u * bx, py = v * v * ay + 2 * v * u * my + u * u * by, an = Math.atan2(v * (my - ay) + u * (by - my), v * (mx - ax) + u * (bx - mx));
      ctx.beginPath(); ctx.moveTo(px - 7 * Math.cos(an - .5), py - 7 * Math.sin(an - .5)); ctx.lineTo(px, py); ctx.lineTo(px - 7 * Math.cos(an + .5), py - 7 * Math.sin(an + .5)); ctx.stroke();
    }
  });
  ctx.globalAlpha = 1; dots.style.transform = `translate(${q.x}px,${q.y}px)`;
}
const plot = () => {
  if (now !== "places") return; seen && paintMap(seen, true);
  $("#areas").hidden = !!who; const o = $("#only"); o.hidden = !who; $("#loose").hidden = !!who; if (who) o.textContent = `${full(P[who])}’s places  ×`;
};
function putDots(z) { // places too close to tell apart share a dot until you zoom in
  const at = {}; EVENTS.forEach(e => { if (e.spot && live(e)) (at[e.spot] ??= []).push(e); });
  const people = l => new Set(l.map(e => e.id)).size; groups = [];
  Object.keys(at).sort((a, b) => people(at[b]) - people(at[a])).forEach(s => {
    const g = groups.find(g => Math.hypot(g.x - XY[s][0] * z, g.y - XY[s][1] * z) < 34);
    if (g) { g.spots.push(s); g.events.push(...at[s]); } else groups.push({ x: XY[s][0] * z, y: XY[s][1] * z, spots: [s], events: [...at[s]] });
  });
  home = {}; groups.forEach(g => g.spots.forEach(s => home[s] = g));
  const taken = []; groups.forEach(g => { const n = people(g.events); g.n = n; g.r = n > 1 ? Math.min(46, 22 + Math.sqrt(n) * 3) : 14; taken.push([g.x - g.r / 2, g.y - g.r / 2, g.x + g.r / 2, g.y + g.r / 2]); });
  const all = s => Object.keys(at).filter(o => SPOTS_AT[o][1] === SPOTS_AT[s][1]).length;
  dots.innerHTML = groups.map((g, i) => {
    const same = new Set(g.spots.map(s => SPOTS_AT[s][1])).size === 1, v = SPOTS_AT[g.spots[0]]; g.name = g.spots.length > 3 && same && g.spots.length > all(g.spots[0]) * .6 ? v[1] : v[0] + (g.spots.length > 1 ? " area" : "");
    const w = g.name.length * 6.9 + 4, h = g.r / 2, side = [["", g.x - w / 2, g.y + h + 3], ["r", g.x + h + 5, g.y - 8], ["l", g.x - h - 5 - w, g.y - 8], ["u", g.x - w / 2, g.y - h - 19]]
      .find(([, l, t]) => !taken.some(b => b[0] < l + w && b[2] > l && b[1] < t + 16 && b[3] > t)), free = !!side; if (free) taken.push([side[1], side[2], side[1] + w, side[2] + 16]);
    const open = spotOpen && g.spots.some(s => spotOpen.includes(s));
    return `<button class="dot${open ? " sel" : ""}${g.events.some(recent) ? "" : " past"}" data-dot="${i}" style="left:${g.x}px;top:${g.y}px;width:${g.r}px;height:${g.r}px" aria-label="${esc(g.name)}, ${g.n} ${g.n > 1 ? "people" : "person"}">${g.n > 1 ? g.n : ""}${free ? `<em class="${side[0]}">${esc(g.name)}</em>` : ""}</button>`;
  }).join("");
}
const span = l => { const a = Math.min(...l.map(e => e.year)), b = Math.max(...l.map(e => e.year)); return a === b ? `${a}` : `${a}–${b}`; };
function dotTip(b) {
  const g = groups[b.dataset.dot]; if (!g) return; const names = [...new Set(g.events.map(e => e.id))].map(i => full(P[i]));
  tip.innerHTML = `<b>${esc(g.name)}</b><span>${span(g.events)}</span><p>${esc(names.slice(0, 4).join(", "))}${names.length > 4 ? ` and ${names.length - 4} more` : ""}</p>`; tip.hidden = false;
  const r = b.getBoundingClientRect(), t = tip.getBoundingClientRect(); tip.style.left = Math.max(8, Math.min(innerWidth - t.width - 8, r.left)) + "px"; tip.style.top = (r.bottom + 24 + t.height < innerHeight ? r.bottom + 24 : r.top - t.height - 8) + "px";
}
function pressDot(b) {
  const g = groups[b.dataset.dot]; tip.hidden = true;
  if (g.spots.length > 1 && seen.k < 60) return area(g.spots, true); // several places: move in until they separate
  openSpots(g.spots);
}
const byPerson = l => [...new Set(l.map(e => e.id))].map(id => `<div class="who"><button data-go="${id}">${face(id)}<span>${esc(full(P[id]))}<small>${esc(REL[id] || P[id].brief)}</small></span></button><ul>${l.filter(e => e.id === id).map(e => `<li>${e.kind === "Born" || e.kind === "Died" ? "" : `<b>${esc(e.when)}</b> `}${esc(e.text)}</li>`).join("")}</ul></div>`).join("");
function openSpots(list) {
  const l = EVENTS.filter(e => list.includes(e.spot)), v = SPOTS_AT[list[0]]; who = null;
  const note = { county: "The dot marks the middle of today’s county. The records don’t say where in the county.", old: "This county became part of Fulton County, so its dot is approximate.", area: "The dot is approximate." }[v[4]];
  box.innerHTML = `${CLOSE}<div class="in"><h2 id="box-name">${esc(list.map(s => SPOTS_AT[s][0]).join(", "))}</h2><p class="rel">${esc(v[1])}, ${span(l)}</p>${note ? `<p class="note">${note}</p>` : ""}<h3>People here</h3>${byPerson(l)}</div>`;
  spotOpen = list; panel(); plot(); history.replaceState(null, "", location.pathname + location.search);
}
const LOOSE = EVENTS.filter(e => e.broad); $("#loose").textContent = `${LOOSE.length} records name only a state or country`;
$("#loose").onclick = () => { box.innerHTML = `${CLOSE}<div class="in"><h2 id="box-name">Not on the map</h2><p class="rel">These records give only a state or country, so there is no town or county to mark.</p>${byPerson(LOOSE)}</div>`; spotOpen = null; panel(); };
document.querySelectorAll("#areas button").forEach(b => b.onclick = () => area(AREAS[b.dataset.area](), true));
$("#only").onclick = () => { who = null; plot(); };
const range = $("#year"); Object.assign(range, { min: EVENTS[0].year, max: LAST_YEAR, value: LAST_YEAR });
function setYear(n) { year = +n; range.value = n; $("#yearout").textContent = year >= LAST_YEAR ? "All years" : year; range.setAttribute("aria-valuetext", $("#yearout").textContent); plot(); }
range.oninput = () => { stop(); setYear(range.value); };
const ICON = { play: '<path d="M7 5v10l8-5z"/>', pause: '<path d="M7 5v10M13 5v10" stroke-width="2.5"/>' };
function stop() { clearInterval(playing); playing = 0; $("#play svg").innerHTML = ICON.play; $("#play").setAttribute("aria-label", "Play through the years"); }
$("#play").onclick = () => {
  if (playing) return stop();
  if (year >= LAST_YEAR) setYear(range.min); $("#play svg").innerHTML = ICON.pause; $("#play").setAttribute("aria-label", "Pause");
  playing = setInterval(() => { setYear(Math.min(LAST_YEAR, year + 1)); if (year >= LAST_YEAR) stop(); }, 100);
};

/* Timeline */
const PIN = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17s5-4.6 5-9a5 5 0 0 0-10 0c0 4.4 5 9 5 9z"/><circle cx="10" cy="8" r="1.7"/></svg>`;
const where = s => `${SPOTS_AT[s][0]}, ${SPOTS_AT[s][1]}`;
const stories = () => STORIES.map(([y, t, d, ids, s]) => `<article class="story"><time>${y}</time><div><h2>${esc(t)}</h2><p>${esc(d)}</p><div class="chips">${ids.map(id => `<button data-id="${id}">${face(id)}${esc(full(P[id]))}</button>`).join("")}${s ? `<button class="at" data-at="${s}">${PIN}${esc(where(s))}</button>` : ""}</div></div></article>`).join("");
const everything = () => {
  const out = {}; EVENTS.forEach(e => { // a wedding is listed once, under the first of the couple
    if (e.kind === "Married" && EVENTS.some(o => o !== e && o.kind === "Married" && o.year === e.year && P[e.id].spouses?.includes(o.id) && EVENTS.indexOf(o) < EVENTS.indexOf(e))) return;
    (out[Math.floor(e.year / 10) * 10] ??= []).push(e);
  });
  return Object.entries(out).map(([d, l]) => `<section class="decade"><h2>${d}s</h2>${l.map(e => `<button class="row" data-id="${e.id}"><time>${esc(e.when)}</time>${face(e.id)}<span><b>${esc(full(P[e.id]))}</b><span>${esc(e.text)}</span></span></button>`).join("")}</section>`).join("");
};
const line = $("#timeline"); line.innerHTML = stories();
document.querySelectorAll("#kinds button").forEach(b => b.onclick = () => {
  document.querySelectorAll("#kinds button").forEach(o => o.setAttribute("aria-pressed", o === b)); line.innerHTML = b.dataset.kind === "all" ? everything() : stories(); line.scrollTop = 0;
});

/* Move and zoom */
let k = 1, x = 0, y = 0, drag = null, moved = false; const pts = new Map();
const small = () => innerWidth <= 760, far = () => now === "fan" && k < .5, TOP = () => small() ? 74 : 90, FOOT = () => small() ? 136 : 92;
function draw(glide) {
  if (now === "places") return drawMap(glide);
  const v = V[now], w = innerWidth, h = innerHeight, m = 90;
  x = Math.min(w - m, Math.max(m - v.w * k, x)); y = Math.min(h - m, Math.max(m - v.h * k, y));
  v.el.classList.toggle("glide", !!glide); v.el.classList.toggle("far", far()); v.el.style.transform = `translate(${x}px,${y}px) scale(${k})`;
  $("#pct").textContent = Math.round(k * 100) + "%";
}
function zoom(f, cx = innerWidth / 2, cy = innerHeight / 2, glide) {
  const n = now === "places" ? Math.min(160, Math.max(.7, k * f)) : Math.min(3, Math.max(.18, k * f)); x = cx - (cx - x) * n / k; y = cy - (cy - y) * n / k; k = n; draw(glide);
}
function fit(glide) {
  if (now === "places") { who = null; return area(Object.keys(SPOTS_AT).filter(s => !SPOTS_AT[s].unused), glide); }
  const v = V[now], w = innerWidth, h = innerHeight - TOP() - FOOT(), pad = small() ? 8 : 28;
  k = Math.min(1.35, (w - pad * 2) / v.w, (h + (now === "fan" && !small() ? 56 : 0)) / v.h); // the fan's corners are empty, so it can run between the controls
  x = (w - v.w * k) / 2; y = TOP() + (h - v.h * k) / 2 - (now === "fan" && !small() ? 10 : 0); draw(glide);
}
function start() {
  if (now === "places") return area(AREAS.us());
  fit(); if (now === "fan" || k >= .68) return;
  const pos = V.tree.pos, s = small(), room = innerHeight - TOP() - FOOT();
  k = Math.max(.6, Math.min(.95, room / (pos.donna.y - pos.barry.y + (s ? 90 : 420)))); // open on Jeremy, with his parents in view
  const c = pos[s ? "barry" : "marion"], e = pos[s ? ROOT : "helene"];
  x = Math.max((innerWidth - (c.x + e.x + W) * k) / 2, innerWidth - (e.x + W) * k - 14); y = TOP() + room / 2 - (pos.barry.y + pos.donna.y + H) / 2 * k; draw();
}
function reveal(id, centre) {
  const p = V[now]?.pos[id]; if (!p) return;
  const right = innerWidth - (chosen && !small() ? 480 : 0), foot = chosen && small() ? innerHeight * .16 : innerHeight - 90;
  if (k < .6 && (centre || !chosen)) k = .95;
  const l = p.x * k + x, t = p.y * k + y;
  if (centre || l < 20 || t < 80 || l + p.w * k > right - 20 || (t + p.h * k > foot && !small())) {
    x = right / 2 - (p.x + p.w / 2) * k; y = innerHeight / 2 - (p.y + p.h / 2) * k; draw(true);
  }
}
view.addEventListener("pointerdown", e => { if (e.button) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = false; drag = [e.clientX, e.clientY]; });
addEventListener("pointermove", e => {
  const o = pts.get(e.pointerId); if (!o) return;
  if (pts.size === 1) {
    if (!moved && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6) return;
    if (!moved) { moved = true; hideTip(); view.classList.add("drag"); }
    x += e.clientX - o[0]; y += e.clientY - o[1]; draw();
  } else {
    moved = true; const q = [...pts].find(([i]) => i !== e.pointerId)[1];
    const a = Math.hypot(o[0] - q[0], o[1] - q[1]), b = Math.hypot(e.clientX - q[0], e.clientY - q[1]);
    x += (e.clientX - o[0]) / 2; y += (e.clientY - o[1]) / 2;
    zoom(b / (a || 1), (e.clientX + q[0]) / 2, (e.clientY + q[1]) / 2);
  }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
});
const up = e => { pts.delete(e.pointerId); if (!pts.size) { drag = null; view.classList.remove("drag"); } };
addEventListener("pointerup", up); addEventListener("pointercancel", up);
view.addEventListener("wheel", e => {
  e.preventDefault(); hideTip();
  if (e.ctrlKey || e.metaKey) zoom(Math.exp(-e.deltaY * .01), e.clientX, e.clientY);
  else { x -= e.deltaX; y -= e.deltaY; draw(); }
}, { passive: false });
main.addEventListener("click", e => {
  if (moved && view.contains(e.target)) return;
  const dot = e.target.closest("[data-dot]"); if (dot) return pressDot(dot);
  const at = e.target.closest("[data-at]"); if (at) { show("places"); area([at.dataset.at]); return openSpots([at.dataset.at]); }
  const b = e.target.closest("[data-id]");
  if (!b) { if (now === "places" && who && !chosen) { who = null; plot(); } return shut(); }
  if (far()) { x += innerWidth / 2 - e.clientX; y += innerHeight / 2 - e.clientY; return zoom(1 / k, undefined, undefined, true); } // too small to read: move closer first
  open(b.dataset.id);
});
$("#zin").onclick = () => zoom(1.25, undefined, undefined, true); $("#zout").onclick = () => zoom(.8, undefined, undefined, true); $("#fit").onclick = () => fit(true);

/* List view */
GENS.forEach(([t, ids]) => {
  const s = document.createElement("section"), d = document.createElement("div"); s.innerHTML = `<h2>${t}</h2>`;
  ids.forEach(id => { const b = card(id); b.innerHTML = `${face(id)}<div><b>${esc(full(P[id]))}</b><span>${esc(years(P[id]) || "Dates not known")}</span></div>`; d.append(b); });
  s.append(d); $("#list").append(s);
});
function show(to) {
  now = to; const move = drawn(), map = to === "places"; stop(); who = null;
  $("#list").hidden = to !== "list"; $("#timeline").hidden = $("#kinds").hidden = to !== "timeline"; view.hidden = $("#zoom").hidden = $("#fit").hidden = !move;
  ["fan", "tree", "places"].forEach(v => V[v].el.hidden = to !== v);
  $("#years").hidden = $("#loose").hidden = $("#areas").hidden = !map; $("#only").hidden = true;
  $("#colour").hidden = map || to === "timeline"; $("#legend").hidden = $("#colour").hidden || body.dataset.colour !== "place";
  document.querySelectorAll("nav button").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === to));
  hideTip(); if (move) start();
}
document.querySelectorAll("nav button").forEach(b => b.onclick = () => { shut(); show(b.dataset.view); });

/* Colour by family side or by birthplace */
Object.entries(PLACES).forEach(([c, v]) => $("#legend").insertAdjacentHTML("beforeend", `<span><i style="background:var(--${c})"></i>${v}</span>`));
document.querySelectorAll("#colour button").forEach(b => b.onclick = () => {
  body.dataset.colour = b.dataset.colour; $("#legend").hidden = b.dataset.colour !== "place";
  document.querySelectorAll("#colour button").forEach(o => o.setAttribute("aria-pressed", o === b));
});

/* Search */
const q = $("#q"), hits = $("#hits"); $("kbd").textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";
q.oninput = () => {
  const words = q.value.toLowerCase().trim().split(/\s+/); if (!words[0]) return void (hits.hidden = true);
  const got = Object.keys(P).filter(id => { const t = (full(P[id]) + " " + P[id].by + " " + P[id].dy).toLowerCase(); return words.every(w => t.includes(w)); });
  hits.innerHTML = got.length ? got.map(id => `<li><button data-hit="${id}">${esc(full(P[id]))} <small>${esc(years(P[id]))}</small></button></li>`).join("") : "<p>No one by that name. Try a first name or a year.</p>";
  hits.hidden = false;
};
const pick = id => { hits.hidden = true; q.value = ""; q.blur(); if ((now === "fan" || now === "tree") && !V[now].nodes[id]) show("tree"); open(id); };
hits.onclick = e => { const b = e.target.closest("button"); if (b) pick(b.dataset.hit); };
q.onkeydown = e => { if (e.key === "Enter") { const b = hits.querySelector("button"); if (b && !hits.hidden) { e.preventDefault(); pick(b.dataset.hit); } } if (e.key === "Escape") { hits.hidden = true; q.blur(); } };
document.addEventListener("click", e => { if (!e.target.closest(".search")) hits.hidden = true; });

start(); let lastW = innerWidth;
addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; if (drawn()) start(); } });
const h = location.hash.slice(1); if (Object.hasOwn(P, h)) { if (!V.fan.nodes[h]) show("tree"); open(h); }
