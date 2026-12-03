// Pure game logic, shared by index.html and race.test.mjs.

// Seeded random numbers so every student in a class gets the same questions on the same day.
export function rng(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function questions(seed, min, max, n = 400) {
  const r = rng(seed), out = [], pick = () => min + Math.floor(r() * (max - min + 1));
  while (out.length < n) {
    const a = pick(), b = pick(), last = out[out.length - 1];
    if (max > min && last && last.a === a && last.b === b) continue; // no same question twice in a row (impossible with one table)
    out.push({ a, b, ans: a * b });
  }
  return out;
}

export function today(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const clamp = (v, lo, hi, d) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };

export function cleanClass(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 12); }

export function readSettings(search) {
  const p = new URLSearchParams(search);
  const min = clamp(p.get("min"), 1, 20, 2);
  return {
    cls: cleanClass(p.get("class")),
    secs: clamp(p.get("t"), 10, 600, 60),
    min,
    max: clamp(p.get("max"), min, 20, Math.max(min, 12)),
    round: clamp(p.get("round"), 1, 99, 1),
    board: p.has("board"),
  };
}

export function cleanName(s) { return String(s || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 20); }

// rows arrive sorted best first; keep each student's best attempt only
export function bestPerName(rows) {
  const seen = new Set();
  return rows.filter(r => { const k = r.name.trim().toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
}

// events arrive newest first. Who is waiting = joins since the last start,
// one per device (several tabs) and one per name (same name on two devices). Oldest join first.
export function waitingList(events) {
  const lastStart = events.findIndex(e => e.kind === "start");
  const seenD = new Set(), seenN = new Set();
  return (lastStart < 0 ? events : events.slice(0, lastStart)).filter(e => {
    if (e.kind !== "join") return false;
    const n = String(e.name).trim().toLowerCase();
    if (seenD.has(e.device) || seenN.has(n)) return false;
    seenD.add(e.device); seenN.add(n); return true;
  }).reverse();
}
