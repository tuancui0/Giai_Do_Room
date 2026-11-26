/**
 * Language layer. Game data is authored in English; other languages are
 * overlays applied *in place* onto the same exported objects, so every module
 * that imports ITEMS / CLUES / PUZZLES / ROOMS / story data sees the active
 * language without extra plumbing. The app remounts on language change.
 */
import { ITEMS } from '../data/items';
import { CLUES } from '../data/clues';
import { PUZZLES } from '../data/puzzles';
import { ROOMS } from '../data/rooms';
import { INTRO_LINES, RECIPES, THREADS, ENDINGS, CREDITS } from '../data/story';
import { UI, type UiKey } from './ui';
import { VI } from './vi';

export type Lang = 'en' | 'vi';
export const LANGS: { id: Lang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'vi', label: 'Tiếng Việt' },
];

const targets = { items: ITEMS, clues: CLUES, puzzles: PUZZLES, rooms: ROOMS, intro: INTRO_LINES, recipes: RECIPES, threads: THREADS, endings: ENDINGS, credits: CREDITS };
type Targets = typeof targets;

// JSON snapshot of the English data (functions such as room.dark are not touched).
const english = JSON.parse(JSON.stringify(targets)) as Targets;

let current: Lang = 'en';

/** Keys whose value is swapped whole (a language may have different answers / nudges). */
const REPLACE_KEYS = new Set(['nudges', 'solution']);

const isObj = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object';

/** Deep-merge `patch` into `target` in place. Arrays of objects merge by index; arrays of primitives are replaced. */
export function deepMerge(target: any, patch: any): void {
  if (Array.isArray(patch) && Array.isArray(target)) {
    if (target.length && target.every(isObj) && patch.every((p) => p == null || isObj(p))) {
      patch.forEach((p, i) => { if (p != null && isObj(target[i])) deepMerge(target[i], p); });
    } else {
      target.splice(0, target.length, ...JSON.parse(JSON.stringify(patch)));
    }
    return;
  }
  for (const [k, v] of Object.entries(patch)) {
    if (v === undefined) continue;
    const cur = target[k];
    if (REPLACE_KEYS.has(k)) { target[k] = JSON.parse(JSON.stringify(v)); continue; }
    if (Array.isArray(v) && Array.isArray(cur)) deepMerge(cur, v);
    else if (isObj(v) && !Array.isArray(v) && isObj(cur) && !Array.isArray(cur)) deepMerge(cur, v);
    else target[k] = JSON.parse(JSON.stringify(v));
  }
}

/** Rooms in an overlay list hotspots / enter events keyed by id; convert to index-based patches. */
function roomPatch(roomId: string, p: any) {
  const room = (ROOMS as any)[roomId];
  const out: any = { ...p };
  if (p.hotspots) {
    out.hotspots = room.hotspots.map((h: any) => p.hotspots[h.id] ?? null);
    for (const id of Object.keys(p.hotspots)) if (!room.hotspots.some((h: any) => h.id === id)) throw new Error(`i18n: unknown hotspot ${roomId}.${id}`);
  }
  if (p.enter) out.enter = (room.enter ?? []).map((e: any) => (p.enter[e.id] ? { text: p.enter[e.id] } : null));
  return out;
}

export function applyLanguage(lang: Lang) {
  // 1. restore English
  for (const k of Object.keys(targets) as (keyof Targets)[]) deepMerge(targets[k], english[k]);
  // 2. overlay
  if (lang === 'vi') {
    deepMerge(ITEMS, VI.items);
    deepMerge(CLUES, VI.clues);
    deepMerge(PUZZLES, VI.puzzles);
    for (const [id, p] of Object.entries(VI.rooms)) deepMerge((ROOMS as any)[id], roomPatch(id, p));
    deepMerge(INTRO_LINES, VI.intro);
    deepMerge(RECIPES, VI.recipes);
    deepMerge(THREADS, VI.threads);
    deepMerge(ENDINGS, VI.endings);
    deepMerge(CREDITS, VI.credits);
  }
  current = lang;
  if (typeof document !== 'undefined') document.documentElement.lang = lang;
}

export const getLang = () => current;

export function detectLang(): Lang {
  try {
    if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('vi')) return 'vi';
  } catch { /* ignore */ }
  return 'en';
}

/** UI string lookup with {var} interpolation. */
export function t(key: UiKey, vars?: Record<string, string | number>): string {
  let s: string = UI[current][key] ?? UI.en[key];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

export { foldAccents } from './fold';
