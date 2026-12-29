// Technical groundwork. Run on the client after loading the approved catalog.
// English is the default until an explicit language choice is saved.
export const LANGUAGES = Object.freeze(["en", "de", "hr"]);
const KEY = "buna:preferences:v2";
const DAY = 86_400_000;

export function localDay(date = new Date()) {
  // Date parts are local; UTC arithmetic avoids 23/25-hour DST days.
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY);
}

export function nextMidnight(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
}

export function chooseLanguage(language) {
  return LANGUAGES.includes(language) ? language : "en";
}

function safelyGet(storage) {
  try {
    const value = JSON.parse(storage?.getItem(KEY) ?? "null");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

function safelySet(storage, value) {
  try { storage?.setItem(KEY, JSON.stringify(value)); } catch {}
  return value;
}

function isSeed(value) {
  return Number.isInteger(value) && value >= 0 && value <= 0xffffffff;
}

export function loadPreferences(storage, now = new Date(),
  randomSeed = () => globalThis.crypto.getRandomValues(new Uint32Array(1))[0]) {
  const prior = safelyGet(storage);
  return safelySet(storage, {
    language: chooseLanguage(prior.language),
    seed: isSeed(prior.seed) ? prior.seed : randomSeed() >>> 0,
    startDay: Number.isInteger(prior.startDay) ? prior.startDay : localDay(now),
  });
}

export function saveLanguage(storage, preferences, language) {
  return safelySet(storage, { ...preferences, language: chooseLanguage(language) });
}

// Deterministic seeded Fisher-Yates shuffle. IDs, not translated wording,
// establish the identity of each verse. Use the same ordered set per cycle.
export function shuffledIds(catalog, seed) {
  const ids = catalog.map(v => v.id);
  if (!ids.length || new Set(ids).size !== ids.length || ids.some(id => !id)) {
    throw new Error("Catalog must contain unique, nonempty verse IDs.");
  }
  ids.sort();
  let state = seed >>> 0;
  function random() {
    state = (state + 0x6d2b79f5) >>> 0;
    let x = Math.imul(state ^ (state >>> 15), state | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  }
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}

export function selectDailyVerse(catalog, preferences, now = new Date()) {
  const order = shuffledIds(catalog, preferences.seed);
  const elapsed = localDay(now) - preferences.startDay;
  const index = ((elapsed % order.length) + order.length) % order.length;
  return catalog.find(v => v.id === order[index]);
}

export function completeCatalog(records) {
  // Explicit approval state; no fabricated translations or silent fallbacks.
  return records.filter(v => v.review === "approved" && LANGUAGES.every(lang => {
    const t = v.translations?.[lang];
    return typeof t?.text === "string" && t.text.trim() &&
      typeof t.reference === "string" && t.reference.trim() &&
      typeof t.edition === "string" && t.edition.trim() &&
      typeof t.source === "string" && t.source.trim() &&
      typeof t.explanation === "string" && t.explanation.trim();
  }));
}

// Revalidate on wake, tab visibility, navigation, and at the next local midnight.
// The returned function disposes listeners and timers on React unmount.
export function watchLocalDay(onDay, win = window, doc = document) {
  let timer;
  let lastDay;
  function refresh() {
    clearTimeout(timer);
    const now = new Date();
    const day = localDay(now);
    if (day !== lastDay) { lastDay = day; onDay(now); }
    // Heartbeat also adapts to manual time/timezone changes and suspended tabs.
    timer = setTimeout(refresh, Math.max(20, Math.min(60_000, nextMidnight(now) - now + 20)));
  }
  win.addEventListener("focus", refresh);
  win.addEventListener("pageshow", refresh);
  doc.addEventListener("visibilitychange", refresh);
  refresh();
  return () => {
    clearTimeout(timer);
    win.removeEventListener("focus", refresh);
    win.removeEventListener("pageshow", refresh);
    doc.removeEventListener("visibilitychange", refresh);
  };
}
