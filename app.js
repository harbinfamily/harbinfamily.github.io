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
const initials = p => p.first[0] + (p.last || "")[0];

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
const V = { fan: { el: $("#fan"), pos: {}, nodes: {} }, tree: { el: $("#tree"), pos: {}, nodes: {}, w: TW, h: TH } };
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
  const b = e.target.closest("[data-id]"); if (!b || far()) return hideTip();
  showTip(b, e); if (view.contains(b)) trace(b.dataset.id);
});
main.addEventListener("pointerleave", hideTip);
view.addEventListener("focusin", e => { const b = e.target.closest("[data-id]"); if (b && b.matches(":focus-visible")) { reveal(b.dataset.id); trace(b.dataset.id); } });

/* Panel with the full story */
const link = id => `<button data-go="${id}">${face(id)}${esc(full(P[id]))}<small>${esc(years(P[id]))}</small></button>`;
let back = null;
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
  box.innerHTML = `<button class="x" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button><div class="in">
    <div class="top">${face(id)}<div><h2 id="box-name">${esc(full(p))}</h2><p class="rel">${esc(REL[id] || p.brief)}</p></div></div>
    <button class="show" data-show="${id}">Show in tree</button>
    <dl>${dates(p).map(d => `<dt>${d[0]}</dt><dd>${esc(d[1])}</dd>`).join("")}</dl>
    ${p.intro || (REL[id] && !p.facts.length && !p.living) ? `<p>${esc(p.intro || p.brief)}</p>` : ""}
    ${p.facts.length ? `<h3>Life</h3><ol class="life">${p.facts.map(f => `<li><b>${f[0]}</b>${esc(f[1])}</li>`).join("")}</ol>` : ""}
    ${fam.length ? `<h3>Family</h3><dl class="fam">${fam.map(f => `<dt>${f[0]}</dt><dd>${f[1].map(link).join("")}</dd>`).join("")}</dl>` : ""}
    ${p.records.length ? `<h3>Records</h3><ul class="recs">${p.records.map(r => `<li><a href="${esc(r[1])}" target="_blank" rel="noopener">${esc(r[0])}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 13l6-6M8 7h5v5"/></svg></a></li>`).join("")}</ul>${signin ? `<p class="note">FamilySearch records need a free FamilySearch account to open.</p>` : ""}` : ""}</div>`;
  if (!chosen) back = document.activeElement;
  chosen = id; hideTip(); box.inert = false; box.classList.add("open"); body.classList.add("reading"); box.scrollTop = 0;
  if (now !== "list") reveal(id);
  box.focus({ preventScroll: true });
  history.replaceState(null, "", "#" + id);
}
function shut() {
  if (!chosen) return;
  chosen = null; box.classList.remove("open"); box.inert = true; body.classList.remove("reading"); hideTip();
  history.replaceState(null, "", location.pathname + location.search); back?.focus?.({ preventScroll: true });
}
box.addEventListener("click", e => {
  const go = e.target.closest("[data-go]"), at = e.target.closest("[data-show]");
  if (go) open(go.dataset.go);
  else if (at) { // brothers, sisters and second wives are only on the Tree view
    const id = at.dataset.show; if (now === "list" || !V[now].nodes[id]) show(V.fan.nodes[id] ? "fan" : "tree");
    if (small()) { shut(); reveal(id, true); chosen = null; trace(id); } else reveal(id, true);
  } else if (e.target.closest(".x")) shut();
});
addEventListener("keydown", e => {
  if (e.key === "Escape" && !e.target.closest(".search")) shut();
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#q").focus(); }
  const c = e.target.closest?.(".cell"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(c.dataset.id); }
});

/* Move and zoom */
let k = 1, x = 0, y = 0, drag = null, moved = false; const pts = new Map();
const small = () => innerWidth <= 760, far = () => now === "fan" && k < .5, TOP = () => small() ? 74 : 90, FOOT = () => small() ? 136 : 92;
function draw(glide) {
  const v = V[now], w = innerWidth, h = innerHeight, m = 90;
  x = Math.min(w - m, Math.max(m - v.w * k, x)); y = Math.min(h - m, Math.max(m - v.h * k, y));
  v.el.classList.toggle("glide", !!glide); v.el.classList.toggle("far", far()); v.el.style.transform = `translate(${x}px,${y}px) scale(${k})`;
  $("#pct").textContent = Math.round(k * 100) + "%";
}
function zoom(f, cx = innerWidth / 2, cy = innerHeight / 2, glide) {
  const n = Math.min(3, Math.max(.18, k * f)); x = cx - (cx - x) * n / k; y = cy - (cy - y) * n / k; k = n; draw(glide);
}
function fit(glide) {
  const v = V[now], w = innerWidth, h = innerHeight - TOP() - FOOT(), pad = small() ? 8 : 28;
  k = Math.min(1.35, (w - pad * 2) / v.w, (h + (now === "fan" && !small() ? 56 : 0)) / v.h); // the fan's corners are empty, so it can run between the controls
  x = (w - v.w * k) / 2; y = TOP() + (h - v.h * k) / 2 - (now === "fan" && !small() ? 10 : 0); draw(glide);
}
function start() {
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
  const b = e.target.closest("[data-id]"); if (moved && view.contains(e.target)) return;
  if (!b) return shut();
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
  now = to; const list = to === "list";
  $("#list").hidden = !list; view.hidden = $("#zoom").hidden = $("#fit").hidden = list; V.fan.el.hidden = to !== "fan"; V.tree.el.hidden = to !== "tree";
  document.querySelectorAll("nav button").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === to));
  hideTip(); if (!list) start();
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
const pick = id => { hits.hidden = true; q.value = ""; q.blur(); if (now !== "list" && !V[now].nodes[id]) show("tree"); open(id); };
hits.onclick = e => { const b = e.target.closest("button"); if (b) pick(b.dataset.hit); };
q.onkeydown = e => { if (e.key === "Enter") { const b = hits.querySelector("button"); if (b && !hits.hidden) { e.preventDefault(); pick(b.dataset.hit); } } if (e.key === "Escape") { hits.hidden = true; q.blur(); } };
document.addEventListener("click", e => { if (!e.target.closest(".search")) hits.hidden = true; });

start(); let lastW = innerWidth;
addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; if (now !== "list") start(); } });
const h = location.hash.slice(1); if (Object.hasOwn(P, h)) { if (!V.fan.nodes[h]) show("tree"); open(h); }
