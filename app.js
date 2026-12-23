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
const world = $("#world"), view = $("#view"), svg = $("#lines"), tip = $("#tip"), box = $("#box");
const pos = {}, nodes = {}, edges = {};
const full = p => [p.first, p.last].filter(Boolean).join(" ");
const short = y => y.replace("about ", "c. ");
const years = p => p.by && /^\d{4}$/.test(p.dy) ? `${short(p.by)}–${p.dy}` : p.living && !p.by ? "living" : p.by ? `b. ${short(p.by)}` : p.dy ? `d. ${p.dy}` : "";
const dates = p => p.living ? (p.by ? [["Born", p.by]] : []) : [["Born", p.born], ["Died", p.died]];
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const colour = p => `var(--${p.place || "none"})`;

function card(id, sib) {
  const p = P[id], b = document.createElement("button");
  b.className = "p" + (sib ? " sib" : ""); b.dataset.id = id; b.style.setProperty("--c", colour(p));
  b.innerHTML = sib ? `<b>${esc(p.tree || p.first)}</b><span>${short(p.by)}${/^\d{4}$/.test(p.dy) ? "–" + p.dy : ""}</span>`
    : `<b>${esc(p.tree || p.first)}</b><span>${esc([p.last, years(p)].filter(Boolean).join(", "))}</span>`;
  b.setAttribute("aria-label", `${full(p)}, ${years(p) || "dates not known"}`);
  return b;
}
function place(id, col, y, h, sib) {
  const b = card(id, sib), x = X0 + col * (W + GAP);
  Object.assign(b.style, { left: x + "px", top: y + "px", width: W + "px", height: h + "px" });
  pos[id] = { x, y, h }; nodes[id] = b; world.append(b);
}
SPOTS.forEach(([id, c, y]) => place(id, c, y, H));
STACKS.forEach(([c, y, ids]) => ids.forEach((id, i) => place(id, c, y + i * S, S - 2, true)));
Object.assign(world.style, { width: TW + "px", height: TH + "px" });

function line(from, to) {
  const a = pos[from], b = pos[to], flip = a.x > b.x, x1 = flip ? a.x : a.x + W, y1 = a.y + H / 2, x2 = flip ? b.x + W : b.x, y2 = b.y + H / 2, m = (x1 + x2) / 2;
  const e = document.createElementNS("http://www.w3.org/2000/svg", "path");
  e.setAttribute("d", `M${x1} ${y1}H${m}V${y2}H${x2}`); svg.append(e); edges[from] = [e, to];
}
Object.entries(P).forEach(([id, p]) => { if (p.kind === "line") [p.father, p.mother].forEach(k => k && line(k, id)); });

Object.entries(PLACES).forEach(([k, v]) => $("#legend").insertAdjacentHTML("beforeend", `<span><i style="background:var(--${k})"></i>${v}</span>`));
$("#legend").insertAdjacentHTML("beforeend", "<span>Small names are brothers and sisters</span>");

/* Hover: summary, and the path from this person down to Jeremy */
function trace(id) {
  world.querySelectorAll(".on").forEach(e => e.classList.remove("on"));
  world.classList.toggle("tracing", !!id);
  if (!id) return;
  nodes[id].classList.add("on");
  let at = P[id].kind === "line" ? id : P[id].kind === "sib" ? P[id].father : null;
  while (at) { nodes[at].classList.add("on"); const e = edges[at]; if (!e) break; e[0].classList.add("on"); at = e[1]; }
}
function showTip(b) {
  const p = P[b.dataset.id];
  tip.style.borderLeft = "";
  tip.innerHTML = `<b>${esc(full(p))}</b>${dates(p).map(d => `${d[0]}: ${esc(d[1])}`).join("<br>")}<p>${esc(p.brief)}</p>`;
  tip.hidden = false;
  const r = b.getBoundingClientRect(), t = tip.getBoundingClientRect();
  tip.style.left = Math.max(8, Math.min(innerWidth - t.width - 8, r.left)) + "px";
  tip.style.top = (r.bottom + 8 + t.height < innerHeight ? r.bottom + 8 : Math.max(8, r.top - t.height - 8)) + "px";
}
const hideTip = () => { tip.hidden = true; trace(null); };
document.querySelector("main").addEventListener("pointerover", e => {
  if (e.pointerType === "touch" || drag) return;
  const b = e.target.closest(".p"); if (!b) return hideTip();
  showTip(b); if (world.contains(b)) trace(b.dataset.id);
});
document.querySelector("main").addEventListener("pointerleave", hideTip);
world.addEventListener("focusin", e => { const b = e.target.closest(".p"); if (b && b.matches(":focus-visible")) { reveal(b.dataset.id); trace(b.dataset.id); } });

/* Box with the full story */
const link = id => `<button data-go="${id}">${esc(full(P[id]))}</button>`;
function open(id) {
  const p = P[id], fam = [];
  if (p.father) fam.push(["Father", [p.father]]);
  if (p.mother) fam.push(["Mother", [p.mother]]);
  if (p.spouses) fam.push([p.spouses.length > 1 ? "Marriages" : p.sex === "f" ? "Husband" : "Wife", p.spouses]);
  const kin = Object.keys(P), kids = kin.filter(k => P[k].father === id || P[k].mother === id);
  const sibs = p.father ? kin.filter(k => k !== id && P[k].father === p.father) : [];
  const age = k => +(P[k].by.match(/\d{4}/) || [0])[0], sort = a => a.sort((x, y) => age(x) - age(y));
  if (kids.length) fam.push([kids.length > 1 ? "Children" : "Child", sort(kids)]);
  if (sibs.length) fam.push(["Brothers and sisters", sort(sibs)]);
  const signin = p.records.some(r => r[1].includes("familysearch"));
  box.style.setProperty("--c", colour(p));
  box.innerHTML = `<button class="x" aria-label="Close">×</button><div class="in"><h2 id="box-name">${esc(full(p))}</h2>
    <p class="rel">${esc(REL[id] || p.brief)}</p><dl>${dates(p).map(d => `<dt>${d[0]}</dt><dd>${esc(d[1])}</dd>`).join("")}</dl>
    ${p.intro || (REL[id] && !p.facts.length && !p.living) ? `<p>${esc(p.intro || p.brief)}</p>` : ""}
    ${p.facts.length ? `<h3>Life</h3><dl class="life">${p.facts.map(f => `<dt>${f[0]}</dt><dd>${esc(f[1])}</dd>`).join("")}</dl>` : ""}
    ${fam.length ? `<h3>Family</h3><dl class="fam">${fam.map(f => `<dt>${f[0]}</dt><dd>${f[1].map(link).join(", ")}</dd>`).join("")}</dl>` : ""}
    ${p.records.length ? `<h3>Records</h3><ul class="recs">${p.records.map(r => `<li><a href="${esc(r[1])}" target="_blank" rel="noopener">${esc(r[0])}</a></li>`).join("")}</ul>${signin ? `<p class="note">FamilySearch records need a free FamilySearch account to open.</p>` : ""}` : ""}</div>`;
  hideTip(); if (!box.open) box.showModal(); box.scrollTop = 0;
  history.replaceState(null, "", "#" + id);
}
box.addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go) { reveal(go.dataset.go); open(go.dataset.go); box.querySelector(".x").focus(); }
  else if (e.target === box || e.target.closest(".x")) box.close();
});
box.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));

/* Move and zoom */
let k = 1, x = 0, y = 0, drag = null, moved = false; const pts = new Map();
function draw(glide) {
  const w = view.clientWidth, h = view.clientHeight, m = 60;
  x = Math.min(w - m, Math.max(m - TW * k, x)); y = Math.min(h - m, Math.max(m - TH * k, y));
  world.classList.toggle("glide", !!glide); world.style.transform = `translate(${x}px,${y}px) scale(${k})`;
}
function zoom(f, cx = view.clientWidth / 2, cy = view.clientHeight / 2, glide) {
  const n = Math.min(2.5, Math.max(.2, k * f)); x = cx - (cx - x) * n / k; y = cy - (cy - y) * n / k; k = n; draw(glide);
}
function fit(glide) {
  const w = view.clientWidth, h = view.clientHeight;
  k = Math.min(1.35, (w - 32) / TW, (h - 80) / TH); x = (w - TW * k) / 2; y = Math.max(16, (h - 50 - TH * k) / 2); draw(glide);
}
function start() {
  fit(); if (k >= .68) return;
  const small = view.clientWidth < 640, room = view.clientHeight - (small ? 150 : 60);
  k = Math.max(.6, Math.min(.95, room / (pos.donna.y - pos.barry.y + (small ? 90 : 420)))); // open on Jeremy, with his parents in view
  const c = pos[small ? "barry" : "marion"], e = pos[small ? ROOT : "helene"];
  x = Math.max((view.clientWidth - (c.x + e.x + W) * k) / 2, view.clientWidth - (e.x + W) * k - 14); y = room / 2 - (pos.barry.y + pos.donna.y + H) / 2 * k; draw();
}
function reveal(id) {
  if (view.hidden) return; const p = pos[id];
  if (k < .6) k = .95;
  const l = p.x * k + x, t = p.y * k + y;
  if (l < 20 || t < 20 || l + W * k > view.clientWidth - 20 || t + p.h * k > view.clientHeight - 70) {
    x = view.clientWidth / 2 - (p.x + W / 2) * k; y = view.clientHeight / 2 - (p.y + p.h / 2) * k; draw(true);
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
    moved = true; const q = [...pts].find(([i]) => i !== e.pointerId)[1], r = view.getBoundingClientRect();
    const a = Math.hypot(o[0] - q[0], o[1] - q[1]), b = Math.hypot(e.clientX - q[0], e.clientY - q[1]);
    x += (e.clientX - o[0]) / 2; y += (e.clientY - o[1]) / 2;
    zoom(b / (a || 1), (e.clientX + q[0]) / 2 - r.left, (e.clientY + q[1]) / 2 - r.top);
  }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
});
const up = e => { pts.delete(e.pointerId); if (!pts.size) { drag = null; view.classList.remove("drag"); } };
addEventListener("pointerup", up); addEventListener("pointercancel", up);
view.addEventListener("wheel", e => {
  e.preventDefault(); hideTip(); const r = view.getBoundingClientRect();
  if (e.ctrlKey || e.metaKey) zoom(Math.exp(-e.deltaY * .01), e.clientX - r.left, e.clientY - r.top);
  else { x -= e.deltaX; y -= e.deltaY; draw(); }
}, { passive: false });
document.querySelector("main").addEventListener("click", e => { const b = e.target.closest(".p"); if (b && !(moved && view.contains(b))) open(b.dataset.id); });
$("#zin").onclick = () => zoom(1.25, undefined, undefined, true); $("#zout").onclick = () => zoom(.8, undefined, undefined, true); $("#fit").onclick = () => fit(true);

/* List view */
GENS.forEach(([t, ids]) => { const s = document.createElement("section"), d = document.createElement("div"); s.innerHTML = `<h2>${t}</h2>`; ids.forEach(id => d.append(card(id))); s.append(d); $("#list").append(s); });
function show(list) {
  $("#list").hidden = !list; view.hidden = $("#zoom").hidden = $("#legend").hidden = list; hideTip();
  $("#v-tree").setAttribute("aria-pressed", !list); $("#v-list").setAttribute("aria-pressed", list);
}
$("#v-tree").onclick = () => show(false); $("#v-list").onclick = () => show(true);

/* Search */
const q = $("#q"), hits = $("#hits");
q.oninput = () => {
  const words = q.value.toLowerCase().trim().split(/\s+/); if (!words[0]) return void (hits.hidden = true);
  const got = Object.keys(P).filter(id => { const t = (full(P[id]) + " " + P[id].by + " " + P[id].dy).toLowerCase(); return words.every(w => t.includes(w)); });
  hits.innerHTML = got.length ? got.map(id => `<li><button data-id="${id}">${esc(full(P[id]))} <small>${esc(years(P[id]))}</small></button></li>`).join("") : "<p>No one by that name. Try a first name or a year.</p>";
  hits.hidden = false;
};
const pick = id => { hits.hidden = true; q.value = ""; reveal(id); open(id); };
hits.onclick = e => { const b = e.target.closest("button"); if (b) pick(b.dataset.id); };
q.onkeydown = e => { if (e.key === "Enter") { const b = hits.querySelector("button"); if (b && !hits.hidden) { e.preventDefault(); pick(b.dataset.id); } } if (e.key === "Escape") hits.hidden = true; };
document.addEventListener("click", e => { if (!e.target.closest(".search")) hits.hidden = true; });

start(); let lastW = innerWidth;
addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; if (!view.hidden) start(); } });
const h = location.hash.slice(1); if (Object.hasOwn(P, h)) { reveal(h); open(h); }
