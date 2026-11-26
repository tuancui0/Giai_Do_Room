import { create } from 'zustand';
import type { Action, CondState, Effect, EndingId, RoomId } from './types';
import { check } from './conditions';
import { ROOMS, ROOM_ORDER } from './data/rooms';
import { PUZZLES } from './data/puzzles';
import { CLUES, LETTER_IDS } from './data/clues';
import { RECIPES, THREADS, THREADS_FOR_RELEASE } from './data/story';
import { ITEMS } from './data/items';
import { checkPuzzle, type CheckResult } from './logic';
import { audio } from './audio';
import { applyLanguage, detectLang, t, type Lang } from './i18n';

export type Screen = 'menu' | 'intro' | 'game' | 'ending';
export type Overlay = null | 'inventory' | 'journal' | 'board' | 'map' | 'pause' | 'settings' | 'credits';

interface Progress extends CondState {
  room: RoomId;
  hints: Record<string, number>;
  threads: string[];
  attempts: Record<string, number>;
  endings: EndingId[];
  playMs: number;
}

export interface Settings { volume: number; muted: boolean; reduceEffects: boolean; textSpeed: number; lang: Lang }

interface Toast { id: number; text: string; tone: 'plain' | 'whisper' }

interface State extends Progress {
  screen: Screen;
  overlay: Overlay;
  overlayStack: Overlay[];
  inspect: string | null;
  puzzle: string | null;
  doc: string | null;
  decision: boolean;
  toast: Toast | null;
  ending: EndingId | null;
  settings: Settings;
  hasSave: boolean;
  sessionStart: number;

  newGame(): void;
  beginPlay(): void;
  continueGame(): boolean;
  quitToMenu(): void;
  enterRoom(id: RoomId): void;
  setOverlay(o: Overlay): void;
  pushOverlay(o: Overlay): void;
  popOverlay(): void;
  openInspect(id: string | null): void;
  runAction(a: Action): void;
  useItem(hotspotId: string, itemId: string): void;
  openPuzzle(id: string | null): void;
  submitPuzzle(id: string, answer: unknown): CheckResult;
  takeHint(id: string): void;
  showDoc(id: string | null): void;
  combine(a: string, b: string): boolean;
  linkThread(a: string, b: string): 'new' | 'known' | 'none';
  setDecision(v: boolean): void;
  finish(e: EndingId): void;
  notify(text: string, tone?: Toast['tone']): void;
  updateSettings(s: Partial<Settings>): void;
}

const SAVE_KEY = 'silent-room/save/v1';
const SETTINGS_KEY = 'silent-room/settings/v1';
const ENDINGS_KEY = 'silent-room/endings/v1';

const freshProgress = (): Progress => ({
  room: 'r1', solved: {}, items: [], clues: [], flags: {}, visits: {},
  hints: {}, threads: [], attempts: {}, endings: readEndings(), playMs: 0,
});

function readJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function writeJSON(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}
function readEndings(): EndingId[] { return readJSON<EndingId[]>(ENDINGS_KEY) ?? []; }

const defaultSettings: Settings = { volume: 0.7, muted: false, reduceEffects: false, textSpeed: 1, lang: detectLang() };
const initialSettings: Settings = { ...defaultSettings, ...(readJSON<Settings>(SETTINGS_KEY) ?? {}) };
if (initialSettings.lang !== 'en' && initialSettings.lang !== 'vi') initialSettings.lang = 'en';
applyLanguage(initialSettings.lang);

/** Validates and repairs a save so a corrupt or outdated file can never strand the player. */
function sanitize(raw: any): Progress | null {
  if (!raw || typeof raw !== 'object') return null;
  const p = freshProgress();
  const arr = (v: unknown) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
  const rec = (v: unknown) => (v && typeof v === 'object' ? (v as Record<string, any>) : {});
  p.solved = Object.fromEntries(Object.keys(rec(raw.solved)).filter((k) => PUZZLES[k]).map((k) => [k, true]));
  p.items = arr(raw.items).filter((i) => ITEMS[i]);
  p.clues = arr(raw.clues).filter((c) => CLUES[c]);
  p.flags = Object.fromEntries(Object.entries(rec(raw.flags)).filter(([, v]) => v === true));
  p.visits = rec(raw.visits);
  p.hints = rec(raw.hints);
  p.attempts = rec(raw.attempts);
  p.threads = arr(raw.threads);
  p.playMs = typeof raw.playMs === 'number' ? raw.playMs : 0;
  const room = ROOM_ORDER.includes(raw.room) ? (raw.room as RoomId) : 'r1';
  p.room = check(ROOMS[room].unlock, p) ? room : 'r1';
  return p;
}

const condState = (s: CondState): CondState => ({ solved: s.solved, items: s.items, clues: s.clues, flags: s.flags, visits: s.visits });

export const useGame = create<State>((set, get) => {
  const applyEffect = (e: Effect) => {
    const s = get();
    const items = [...s.items.filter((i) => !(e.removeItems ?? []).includes(i))];
    (e.items ?? []).forEach((i) => { if (!items.includes(i)) items.push(i); });
    const clues = [...s.clues];
    const newClues = (e.clues ?? []).filter((c) => !clues.includes(c));
    clues.push(...newClues);
    const flags = { ...s.flags };
    (e.flags ?? []).forEach((f) => { flags[f] = true; });
    set({ items, clues, flags });
    if (e.sfx) audio.sfx(e.sfx);
    else if (e.items?.length) audio.sfx('pickup');
    if (e.message) get().notify(e.message);
    else if (newClues.length && !e.show) get().notify(t('toast.added', { title: CLUES[newClues[0]].title }));
    if (e.show) set({ doc: e.show });
  };

  const updateTension = () => {
    const n = Object.keys(get().solved).length;
    audio.setTension(n / 13);
  };

  return {
    ...freshProgress(),
    screen: 'menu',
    overlay: null,
    overlayStack: [],
    inspect: null,
    puzzle: null,
    doc: null,
    decision: false,
    toast: null,
    ending: null,
    settings: initialSettings,
    hasSave: !!readJSON(SAVE_KEY),
    sessionStart: Date.now(),

    newGame() {
      try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
      set({ ...freshProgress(), screen: 'intro', overlay: null, overlayStack: [], inspect: null, puzzle: null, doc: null, decision: false, ending: null, hasSave: false });
      audio.setAmbience(null);
    },

    beginPlay() {
      set({ screen: 'game', sessionStart: Date.now() });
      applyEffect({ clues: ['c-voice'] });
      get().enterRoom('r1');
    },

    continueGame() {
      const p = sanitize(readJSON(SAVE_KEY));
      if (!p) { set({ hasSave: false }); return false; }
      set({ ...p, screen: 'game', overlay: null, overlayStack: [], inspect: null, puzzle: null, doc: null, decision: false, ending: null, sessionStart: Date.now() });
      updateTension();
      audio.setAmbience(ROOMS[p.room].ambience);
      get().notify(t('toast.resume', { room: ROOMS[p.room].title }));
      return true;
    },

    quitToMenu() {
      saveNow();
      set({ screen: 'menu', overlay: null, overlayStack: [], inspect: null, puzzle: null, doc: null, decision: false, hasSave: !!readJSON(SAVE_KEY) });
      audio.setAmbience(null);
    },

    enterRoom(id) {
      const s = get();
      const room = ROOMS[id];
      if (!check(room.unlock, condState(s))) { get().notify(t('toast.locked')); return; }
      const visits = { ...s.visits, [id]: (s.visits[id] ?? 0) + 1 };
      set({ room: id, visits, inspect: null, overlay: null, overlayStack: [] });
      updateTension();
      audio.setAmbience(room.ambience);
      if (s.room !== id) audio.sfx('door');
      // Environmental events: the first eligible unseen one fires.
      const cs = condState(get());
      const ev = (room.enter ?? []).filter((e) => !cs.flags[`seen:${e.id}`] && check(e.when, cs)).pop();
      if (ev) {
        set({ flags: { ...get().flags, [`seen:${ev.id}`]: true } });
        window.setTimeout(() => {
          if (get().room !== id || get().screen !== 'game') return; // left already: don't leak into another room
          get().notify(ev.text, 'whisper'); audio.sfx('whisper');
        }, 1100);
      }
    },

    setOverlay(o) { set({ overlay: o, overlayStack: [] }); if (o) audio.sfx('click'); },
    pushOverlay(o) {
      const s = get();
      set({ overlayStack: s.overlay ? [...s.overlayStack, s.overlay] : s.overlayStack, overlay: o });
      audio.sfx('click');
    },
    popOverlay() {
      const st = [...get().overlayStack];
      const prev = st.pop() ?? null;
      set({ overlay: prev, overlayStack: st });
    },

    openInspect(id) { set({ inspect: id }); if (id) audio.sfx('click'); },

    runAction(a) {
      const s = get();
      switch (a.type) {
        case 'puzzle': get().openPuzzle(a.puzzle); break;
        case 'goto': get().enterRoom(a.room); break;
        case 'read': applyEffect({ clues: [a.clue], show: a.clue, sfx: 'page' }); break;
        case 'decision': set({ decision: true, inspect: null }); break;
        case 'effect':
          if (!a.repeatable && s.flags[`done:${a.id}`]) return;
          set({ flags: { ...get().flags, [`done:${a.id}`]: true } });
          applyEffect(a.effect);
          break;
      }
    },

    useItem(hotspotId, itemId) {
      const s = get();
      const hs = ROOMS[s.room].hotspots.find((h) => h.id === hotspotId);
      const use = hs?.uses?.[itemId];
      if (!use || !check(use.when, condState(s)) || s.flags[`done:${use.id}`]) {
        audio.sfx('thud');
        get().notify(t('toast.noUse', { item: ITEMS[itemId].name.toLowerCase() }));
        return;
      }
      set({ flags: { ...s.flags, [`done:${use.id}`]: true } });
      applyEffect(use.effect);
    },

    openPuzzle(id) { set({ puzzle: id, inspect: null }); if (id) audio.sfx('click'); },

    submitPuzzle(id, answer) {
      const def = PUZZLES[id];
      if (get().solved[id]) return { ok: true };
      const res = checkPuzzle(def, answer);
      if (res.ok) {
        set({ solved: { ...get().solved, [id]: true } });
        applyEffect({ ...def.onSolve, message: undefined });
        updateTension();
        saveNow();
      } else {
        set({ attempts: { ...get().attempts, [id]: (get().attempts[id] ?? 0) + 1 } });
        audio.sfx('fail');
      }
      return res;
    },

    takeHint(id) {
      const lvl = get().hints[id] ?? 0;
      if (lvl >= 3) return;
      set({ hints: { ...get().hints, [id]: lvl + 1 } });
      audio.sfx('whisper');
    },

    showDoc(id) { set({ doc: id }); },

    combine(a, b) {
      const r = RECIPES.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a));
      if (!r) { audio.sfx('thud'); get().notify(t('toast.noCombine')); return false; }
      const items = get().items.filter((i) => i !== a && i !== b);
      items.push(r.result);
      set({ items });
      audio.sfx('success');
      get().notify(r.message);
      return true;
    },

    linkThread(a, b) {
      const t = THREADS.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a));
      if (!t) { audio.sfx('thud'); return 'none'; }
      const key = [t.a, t.b].sort().join('|');
      if (get().threads.includes(key)) return 'known';
      set({ threads: [...get().threads, key] });
      audio.sfx('whisper');
      return 'new';
    },

    setDecision(v) { set({ decision: v }); },

    finish(e) {
      const endings = Array.from(new Set([...readEndings(), e]));
      writeJSON(ENDINGS_KEY, endings);
      try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
      set({ screen: 'ending', ending: e, endings, decision: false, overlay: null, hasSave: false });
      audio.setAmbience(e === 'denial' ? ROOMS.r1.ambience : null);
      audio.sfx(e === 'denial' ? 'whisper' : 'success');
    },

    notify(text, tone = 'plain') { set({ toast: { id: Date.now() + Math.random(), text, tone } }); },

    updateSettings(patch) {
      const settings = { ...get().settings, ...patch };
      if (patch.lang && patch.lang !== get().settings.lang) applyLanguage(patch.lang);
      set({ settings });
      writeJSON(SETTINGS_KEY, settings);
      audio.setVolume(settings.volume, settings.muted);
    },
  };
});

/* ─────────── Persistence ─────────── */

function snapshot(): Record<string, unknown> {
  const s = useGame.getState();
  const playMs = s.playMs + (Date.now() - s.sessionStart);
  return {
    v: 1, room: s.room, solved: s.solved, items: s.items, clues: s.clues, flags: s.flags,
    visits: s.visits, hints: s.hints, threads: s.threads, attempts: s.attempts, playMs, savedAt: Date.now(),
  };
}

export function saveNow() {
  const s = useGame.getState();
  if (s.screen !== 'game') return;
  writeJSON(SAVE_KEY, snapshot());
}

export function readSaveMeta(): { room: RoomId; solved: number; savedAt: number } | null {
  const raw = readJSON<any>(SAVE_KEY);
  const p = sanitize(raw);
  if (!p) return null;
  return { room: p.room, solved: Object.keys(p.solved).length, savedAt: raw.savedAt ?? 0 };
}

let saveTimer: number | undefined;
useGame.subscribe((s, prev) => {
  if (s.screen !== 'game') return;
  // Autosave whenever meaningful progress changes (debounced).
  if (
    s.solved !== prev.solved || s.items !== prev.items || s.clues !== prev.clues ||
    s.flags !== prev.flags || s.room !== prev.room || s.threads !== prev.threads || s.hints !== prev.hints
  ) {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveNow, 250);
  }
});
window.addEventListener('beforeunload', saveNow);
audio.setVolume(useGame.getState().settings.volume, useGame.getState().settings.muted);

/* ─────────── Derived helpers ─────────── */

export const selectCond = (s: State): CondState => condState(s);
export const canRelease = (s: Pick<State, 'clues' | 'threads'>) =>
  LETTER_IDS.every((l) => s.clues.includes(l)) && s.threads.length >= THREADS_FOR_RELEASE;
