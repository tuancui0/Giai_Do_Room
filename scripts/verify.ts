declare const process: { exit(code: number): never };
/* Headless end-to-end verification of THE SILENT ROOM.
 * - every puzzle level is solvable (breadth-first solvers) and does not start solved
 * - the whole game can be played through the real store, room by room
 * - save/load, corrupted saves, all three endings
 * - the Vietnamese overlay is complete and switching languages is lossless
 * Run: npm run verify
 */
const mem: Record<string, string> = {};
(globalThis as any).window = globalThis;
(globalThis as any).localStorage = {
  getItem: (k: string) => (k in mem ? mem[k] : null),
  setItem: (k: string, v: string) => { mem[k] = String(v); },
  removeItem: (k: string) => { delete mem[k]; },
};
(globalThis as any).addEventListener = () => {};

let failures = 0;
let passes = 0;
function ok(cond: unknown, msg: string) {
  if (cond) passes++; else { failures++; console.error('  ✗ ' + msg); }
}

async function main() {
  const { useGame, saveNow, canRelease } = await import('../src/game/store');
  const { ROOMS } = await import('../src/game/data/rooms');
  const { PUZZLES, PUZZLE_LIST } = await import('../src/game/data/puzzles');
  const { CLUES, LETTER_IDS } = await import('../src/game/data/clues');
  const { ITEMS } = await import('../src/game/data/items');
  const { check } = await import('../src/game/conditions');
  const { checkPuzzle } = await import('../src/game/logic');
  const M = await import('../src/game/mechanics');
  const S = await import('./solvers');

  const G = () => useGame.getState();
  const cs = () => ({ solved: G().solved, items: G().items, clues: G().clues, flags: G().flags, visits: G().visits });

  console.log('\n— Levels: solvable, not pre-solved, sensible length');
  const P = PUZZLES;
  const sol: Record<string, unknown> = {};
  const len = (id: string, moves: unknown[] | null, min: number) => {
    ok(moves !== null, `${id} is solvable`);
    ok(moves && moves.length >= min, `${id} needs at least ${min} moves (has ${moves?.length})`);
  };
  // Timing
  ok(!M.timingWin(P.p1.config, P.p1.config.hands.map((h: any) => h.start)), 'p1 hands do not start on their marks');
  sol.p1 = P.p1.config.hands.map((h: any) => h.target);
  // Sliding
  ok(!M.slidingWin(M.slidingStart(P.p2.config)), 'p2 starts scrambled');
  len('p2', S.solveSliding(P.p2.config), 12);
  sol.p2 = Array.from({ length: 9 }, (_, i) => i);
  // Rings
  ok(!M.ringsWin(P.p3.config.start), 'p3 starts misaligned');
  len('p3', S.solveRings(P.p3.config), 4);
  sol.p3 = P.p3.config.start.map(() => 0);
  // Perspective
  ok(!M.perspWin(P.p4.config, P.p4.config.start), 'p4 does not start aligned');
  ok(P.p4.config.depths.length === P.p4.config.strokes.length, 'p4 every stroke has a depth');
  ok(P.p4.config.depths.filter((d: number) => d !== 0).length >= P.p4.config.strokes.length - 1, 'p4 strokes are scattered at other viewpoints');
  sol.p4 = P.p4.config.target;
  // Jigsaw
  ok([...P.p5.config.tray].sort().join() === '0,1,2,3,4,5', 'p5 tray holds every piece once');
  ok(P.p5.config.startRot.some((r: number) => r % 4 !== 0), 'p5 some pieces start rotated');
  sol.p5 = Array.from({ length: 6 }, (_, i) => ({ piece: i, rot: 0 }));
  // Shadow
  ok(!M.shadowWin(P.p6.config, P.p6.config.start), 'p6 does not start matched');
  sol.p6 = { yaw: 0, pitch: 0 };
  // Mirrors
  const mir = S.solveMirrors(P.p7.config);
  ok(mir.solutions > 0 && !M.mirrorsWin(P.p7.config, P.p7.config.start), `p7 solvable (${mir.solutions} configs) and not lit at start`);
  sol.p7 = mir.example;
  // Lights
  ok(!M.lightsWin(M.lightsStart(P.p8.config)), 'p8 starts with screens off');
  len('p8', S.solveLights(P.p8.config), 3);
  sol.p8 = Array(16).fill(true);
  // Stealth
  const st = S.solveStealth(P.p9.config);
  len('p9', st, 8);
  sol.p9 = st;
  ok(!M.stealthVision(P.p9.config, 0).has(M.stealthInit(P.p9.config).pos), 'p9 start square is not watched');
  // Pipes
  ok(!M.pipesWin(P.p10.config, P.p10.config.startRot), 'p10 bulbs start dark');
  ok(M.pipesWin(P.p10.config, P.p10.config.tiles.map(() => 0)), 'p10 authored layout lights every bulb');
  sol.p10 = P.p10.config.tiles.map(() => 0);
  // Push / ice / gravity
  const pu = S.solvePush(P.p11.config); len('p11', pu, 8); sol.p11 = pu;
  const ic = S.solveIce(P.p12.config); len('p12', ic, 5); sol.p12 = ic;
  const gr = S.solveGravity(P.p13.config); len('p13', gr, 5); sol.p13 = gr;

  for (const p of PUZZLE_LIST) {
    ok(checkPuzzle(p, sol[p.id]).ok, `${p.id} accepts its solution`);
    ok(p.hints.length === 3 && p.prompt && p.controls, `${p.id} has goal, controls and 3 hints`);
  }

  console.log('— Wrong / tampered answers are rejected');
  const wrongs: Record<string, unknown> = {
    p1: [P.p1.config.hands[0].target, null], p2: M.slidingStart(P.p2.config), p3: P.p3.config.start, p4: P.p4.config.start,
    p5: Array(6).fill(null), p6: P.p6.config.start, p7: P.p7.config.start, p8: M.lightsStart(P.p8.config),
    p9: ['R', 'R', 'R'], p10: P.p10.config.startRot, p11: ['U'], p12: ['U'], p13: ['L'],
  };
  for (const [id, a] of Object.entries(wrongs)) ok(!checkPuzzle(P[id], a).ok, `${id} rejects an unfinished state`);
  ok(!checkPuzzle(P.p9, 'garbage').ok && !checkPuzzle(P.p11, null).ok, 'malformed answers do not crash or pass');

  console.log('— Data references');
  for (const room of Object.values(ROOMS)) for (const h of room.hotspots) {
    for (const s of h.states) for (const a of s.actions ?? []) {
      if (a.type === 'puzzle') ok(!!P[a.puzzle], `${h.id}: puzzle ${a.puzzle} exists`);
      if (a.type === 'read') ok(!!CLUES[a.clue], `${h.id}: clue ${a.clue} exists`);
      if (a.type === 'effect') (a.effect.clues ?? []).forEach((c) => ok(!!CLUES[c], `${h.id}: clue ${c} exists`));
    }
    for (const [it, u] of Object.entries(h.uses ?? {})) { ok(!!ITEMS[it], `${h.id}: item ${it} exists`); (u.effect.items ?? []).forEach((i) => ok(!!ITEMS[i], `item ${i} exists`)); }
  }
  for (const p of PUZZLE_LIST) {
    (p.onSolve.clues ?? []).forEach((c) => ok(!!CLUES[c], `${p.id}: reward clue ${c} exists`));
    (p.onSolve.items ?? []).forEach((i) => ok(!!ITEMS[i], `${p.id}: reward item ${i} exists`));
  }

  console.log('— Full playthrough via the store');
  const actionsHere = () => {
    const out: { hs: string; a: any }[] = [];
    for (const h of ROOMS[G().room].hotspots) {
      if (!check(h.when, cs())) continue;
      const stt = h.states.find((x) => check(x.when, cs()));
      for (const a of stt?.actions ?? []) {
        if (!check((a as any).when, cs())) continue;
        if (a.type === 'effect' && !a.repeatable && G().flags[`done:${a.id}`]) continue;
        out.push({ hs: h.id, a });
      }
    }
    return out;
  };
  const effect = (hs: string, id: string) => {
    const f = actionsHere().find((x) => x.hs === hs && x.a.type === 'effect' && x.a.id === id);
    ok(!!f, `[${G().room}] ${hs} offers ${id}`); if (f) G().runAction(f.a); G().showDoc(null);
  };
  const go = (hs: string) => {
    const f = actionsHere().find((x) => x.hs === hs && x.a.type === 'goto');
    ok(!!f, `[${G().room}] ${hs} leads onward`); if (f) G().runAction(f.a);
  };
  const solve = (hs: string, pid: string) => {
    ok(!actionsHere().some((x) => x.a.type === 'puzzle' && x.a.puzzle !== pid && !G().solved[x.a.puzzle] && P[x.a.puzzle].room !== G().room), 'no cross-room puzzle leaks');
    const f = actionsHere().find((x) => x.hs === hs && x.a.type === 'puzzle' && x.a.puzzle === pid);
    ok(!!f, `[${G().room}] puzzle ${pid} reachable from ${hs}`);
    G().openPuzzle(pid);
    ok(G().submitPuzzle(pid, sol[pid]).ok, `${pid} solved in the store`);
    G().openPuzzle(null);
  };
  const use = (hs: string, item: string) => { ok(G().items.includes(item), `holding ${item}`); G().useItem(hs, item); };
  const notYet = (hs: string, pid: string) => ok(!actionsHere().some((x) => x.hs === hs && x.a.type === 'puzzle' && x.a.puzzle === pid), `${pid} is gated until its prerequisite`);

  G().newGame(); G().beginPlay();
  ok(G().room === 'r1' && !check(ROOMS.r2.unlock, cs()), 'starts in r1, r2 locked');
  notYet('frame', 'p2'); notYet('door1', 'p3');
  solve('clock', 'p1');
  use('nightstand', 'brass-key');
  ok(G().items.includes('photo-pieces') && !G().items.includes('brass-key'), 'drawer: key → photo pieces');
  solve('frame', 'p2');
  use('door1', 'door-dial');
  solve('door1', 'p3');
  effect('bed', 'l1');
  go('door1'); ok(G().room === 'r2', 'entered r2');
  notYet('desk', 'p5');
  solve('board', 'p4');
  solve('desk', 'p5');
  solve('safe', 'p6');
  effect('lamp', 'l2');
  use('door2', 'observation-key');
  go('door2'); ok(G().room === 'r3', 'entered r3');
  notYet('monitors', 'p8'); notYet('door3', 'p9');
  solve('cameras', 'p7');
  solve('monitors', 'p8');
  solve('door3', 'p9');
  effect('mixer', 'l3');
  go('door3'); ok(G().room === 'r4', 'entered r4');
  notYet('crates', 'p11'); notYet('balllock', 'p12');
  solve('panel', 'p10');
  effect('heater', 'l4');
  solve('crates', 'p11');
  solve('balllock', 'p12');
  go('door4'); ok(G().room === 'r5', 'entered r5');
  solve('table', 'p13');
  ok(Object.keys(G().solved).length === 13, 'all 13 puzzles solved');
  const d = actionsHere().find((x) => x.hs === 'door5' && x.a.type === 'decision');
  ok(!!d, 'final door offers the decision'); if (d) G().runAction(d.a);
  ok(G().decision, 'decision opens');
  ok(canRelease({ clues: G().clues }), 'all four letter pieces found on the way → release available');

  console.log('— Save / load');
  saveNow();
  const before = JSON.stringify({ s: G().solved, i: G().items, c: G().clues, r: G().room });
  G().quitToMenu();
  ok(G().continueGame(), 'continue loads');
  ok(JSON.stringify({ s: G().solved, i: G().items, c: G().clues, r: G().room }) === before, 'state identical after load');
  G().enterRoom('r1'); ok(G().room === 'r1', 'map travel back to r1');
  G().enterRoom('r5'); ok(G().room === 'r5', 'map travel to r5');
  G().quitToMenu();
  mem['silent-room/save/v1'] = '{"room":"r9","solved":{"pX":true,"p1":true},"items":[1,"brass-key"],"flags":"bad"}';
  ok(G().continueGame() && G().room === 'r1' && G().solved.p1 && !G().solved.pX && G().items.join() === 'brass-key', 'corrupt save is sanitised');

  console.log('— Endings');
  ok(!canRelease({ clues: LETTER_IDS.slice(0, 3) }), 'release needs every letter piece');
  for (const e of ['denial', 'acceptance', 'release'] as const) {
    G().newGame(); G().beginPlay(); G().finish(e);
    ok(G().screen === 'ending' && G().ending === e, `ending ${e} reachable`);
  }
  ok(G().endings.length === 3, 'endings recorded');

  console.log('— Vietnamese (vi)');
  const i18n = await import('../src/game/i18n');
  const { UI } = await import('../src/game/i18n/ui');
  const story = await import('../src/game/data/story');
  const dataNow = () => JSON.stringify({ ITEMS, CLUES, PUZZLES, ROOMS, i: story.INTRO_LINES, e: story.ENDINGS, c: story.CREDITS });
  const enBefore = dataNow();
  const enObj = JSON.parse(enBefore);
  i18n.applyLanguage('vi');
  const viObj = JSON.parse(dataNow());
  const TEXT_KEYS = new Set(['name', 'text', 'title', 'subtitle', 'label', 'message', 'prompt', 'controls', 'reveal', 'tag']);
  const LIST_KEYS = new Set(['wrong', 'hints', 'body']);
  const SAME_IN_VI = new Set(['React · TypeScript · Zustand · Framer Motion', 'Cormorant Garamond · IBM Plex Mono']);
  const untranslated: string[] = [];
  const walk = (en: any, vi: any, path: string, key = '') => {
    if (typeof en === 'string') {
      const isText = TEXT_KEYS.has(key) || LIST_KEYS.has(key) || /^\.(i|c)\[/.test(path) || /^\.PUZZLES\.p\d+\.kind$/.test(path);
      if (isText && en === vi && /[a-z]{3}/.test(en) && !SAME_IN_VI.has(en)) untranslated.push(`${path} = “${en.slice(0, 50)}”`);
      return;
    }
    if (Array.isArray(en)) en.forEach((v, i) => walk(v, vi?.[i], `${path}[${i}]`, key));
    else if (en && typeof en === 'object') for (const k of Object.keys(en)) walk(en[k], vi?.[k], `${path}.${k}`, k);
  };
  walk(enObj, viObj, '');
  ok(untranslated.length === 0, `all player-facing text translated (${untranslated.length} missing)`);
  untranslated.slice(0, 15).forEach((u) => console.error('    untranslated: ' + u));
  // Level data must be identical in both languages (only text is translated).
  const levels = (o: any) => JSON.stringify(Object.fromEntries(Object.entries(o.PUZZLES).map(([k, p]: any) => [k, { type: p.type, config: p.config }])));
  ok(levels(enObj) === levels(viObj), 'puzzle levels identical in vi and en');
  for (const p of PUZZLE_LIST) ok(checkPuzzle(p, sol[p.id]).ok, `${p.id} still solvable in vi`);
  ok(Object.keys(UI.en).every((k) => (UI.vi as any)[k]), 'every UI key exists in vi');
  ok(i18n.t('toast.added', { title: 'X' }).startsWith('Đã ghi'), 't() uses the active language');
  i18n.applyLanguage('en');
  ok(dataNow() === enBefore, 'switching back to English restores every string exactly');

  console.log(`\n${passes} checks passed, ${failures} failed.`);
  console.log('Solutions:', JSON.stringify({ p7: sol.p7, p9: (sol.p9 as string[]).join(''), p11: (sol.p11 as string[]).join(''), p12: (sol.p12 as string[]).join(''), p13: (sol.p13 as string[]).join(''), p2: S.solveSliding(P.p2.config), p3: S.solveRings(P.p3.config), p8: S.solveLights(P.p8.config) }));
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
