declare const process: { exit(code: number): never };
/* Headless end-to-end verification of THE SILENT ROOM.
 * Plays the whole game through the real store, checks every puzzle's logic,
 * dependency ordering, clue availability, save/load and all three endings.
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
  if (cond) { passes++; } else { failures++; console.error('  ✗ ' + msg); }
}

async function main() {
  const { useGame, saveNow, canRelease } = await import('../src/game/store');
  const { ROOMS } = await import('../src/game/data/rooms');
  const { PUZZLES, PUZZLE_LIST, caesar, CIPHER_TEXT, CIPHER_PLAIN, CIPHER_SHIFT } = await import('../src/game/data/puzzles');
  const { CLUES, MEMORY_IDS } = await import('../src/game/data/clues');
  const { THREADS } = await import('../src/game/data/story');
  const { check } = await import('../src/game/conditions');
  const { checkPuzzle, panelRulesHold } = await import('../src/game/logic');
  const { ITEMS } = await import('../src/game/data/items');

  const G = () => useGame.getState();
  const cs = () => ({ solved: G().solved, items: G().items, clues: G().clues, flags: G().flags, visits: G().visits });

  console.log('\n— Static data checks');
  ok(PUZZLE_LIST.length >= 12, `at least 12 puzzles (have ${PUZZLE_LIST.length})`);
  ok(caesar(CIPHER_TEXT, -CIPHER_SHIFT) === CIPHER_PLAIN, 'cipher decodes with shift 14');
  ok(CIPHER_SHIFT === 14 && PUZZLES.p1.solution.m === 14, 'cipher shift equals clock minutes');
  // Panel uniqueness
  const sols: boolean[][] = [];
  for (let m = 0; m < 64; m++) {
    const on = [0, 1, 2, 3, 4, 5].map((i) => !!(m & (1 << i)));
    if (panelRulesHold(on)) sols.push(on);
  }
  ok(sols.length === 1, `panel rules have exactly one solution (found ${sols.length})`);
  ok(JSON.stringify(sols[0]) === JSON.stringify(PUZZLES.p10.solution), 'panel solution matches rules');
  // Fuse arithmetic from the inspection report
  const loads: Record<string, number> = { HALL: 1150, BEDROOM: 2300, KITCHEN: 3450, HEATER: 4600 };
  ok(Object.entries(loads).every(([k, w]) => w / 230 === PUZZLES.p11.solution[k]), 'fuse ratings = load / 230 V');
  ok(Object.entries(loads).every(([k, w]) => CLUES['c-inspect'].text.includes(`${k}`) && CLUES['c-inspect'].text.includes(`${w} W`)), 'inspection report lists every load');
  // Stair-game sequence n(n+1)
  ok([1, 2, 3, 4, 5, 6, 7].map((n) => n * (n + 1)).join(',') === '2,6,12,20,30,42,56', 'stair sequence n(n+1)');
  ok(PUZZLES.p6.solution[0] === '4256', 'safe = next two terms');
  // Memories order
  const memSorted = [...MEMORY_IDS].sort((a, b) => CLUES[a].order! - CLUES[b].order!);
  ok(JSON.stringify(memSorted) === JSON.stringify(PUZZLES.p13.solution), 'reconstruction solution follows memory chronology');
  ok([...PUZZLES.p13.config.items].sort().join() === [...MEMORY_IDS].sort().join(), 'reconstruction uses every memory');
  // Cameras: route code is camera numbers sorted by timestamp
  const feeds = [...PUZZLES.p8.config.feeds].sort((a: any, b: any) => a.time.localeCompare(b.time));
  ok(feeds.map((f: any) => f.cam).join('') === PUZZLES.p8.solution[0], 'route code = cameras in time order');
  // Levers: camera symbols in route order
  const symText = CLUES['c-cam-symbols'].text;
  const symOf = (cam: number) => new RegExp(`CAM ${cam} — (\\S)`).exec(symText)![1];
  ok(feeds.map((f: any) => symOf(f.cam)).join('') === PUZZLES.p12.solution.join(''), 'lever order = camera symbols in route order');
  ok([...PUZZLES.p12.config.symbols].sort().join() === [...PUZZLES.p12.solution].sort().join(), 'lever symbols match');
  // Diary order: d5 is the 14th, p3 accepts 1410
  ok(PUZZLES.p3.solution.includes('1410'), 'keypad accepts day-month date');
  // Every clue/item/puzzle referenced by data exists
  for (const room of Object.values(ROOMS)) {
    for (const h of room.hotspots) {
      for (const st of h.states) for (const a of st.actions ?? []) {
        if (a.type === 'puzzle') ok(!!PUZZLES[a.puzzle], `${h.id}: puzzle ${a.puzzle} exists`);
        if (a.type === 'read') ok(!!CLUES[a.clue], `${h.id}: clue ${a.clue} exists`);
        if (a.type === 'effect') (a.effect.clues ?? []).forEach((c) => ok(!!CLUES[c], `${h.id}: clue ${c} exists`));
      }
      Object.keys(h.uses ?? {}).forEach((i) => ok(!!ITEMS[i], `${h.id}: item ${i} exists`));
    }
  }
  for (const p of PUZZLE_LIST) {
    (p.onSolve.clues ?? []).forEach((c) => ok(!!CLUES[c], `${p.id}: reward clue ${c} exists`));
    (p.onSolve.items ?? []).forEach((i) => ok(!!ITEMS[i], `${p.id}: reward item ${i} exists`));
    ok(p.hints.length === 3, `${p.id}: has 3 hints`);
  }
  for (const t of THREADS) ok(CLUES[t.a] && CLUES[t.b], `thread ${t.title} references real clues`);
  for (const o of PUZZLES.p5.config.options) ok(!!CLUES[o.clue], `p5 option ${o.id} clue exists`);

  console.log('— Wrong answers are rejected');
  const wrongs: Record<string, unknown> = {
    p1: { h: 2, m: 0 }, p2: ['d2', 'd1', 'd3', 'd4', 'd5'], p3: '0214', p4: 'ASHES', p5: ['s-storm', 's-wire'],
    p6: '4250', p7: [1, 3, 0, 2, 3, 2], p8: '1234', p9: 'NORA', p10: [false, true, false, true, false, true],
    p11: { HALL: 5, BEDROOM: 10, KITCHEN: 15, HEATER: 30 }, p12: ['□', '△', '◯', '✕'], p13: [...PUZZLES.p13.config.items],
  };
  for (const [id, ans] of Object.entries(wrongs)) ok(!checkPuzzle(PUZZLES[id], ans).ok, `${id} rejects a wrong answer`);
  ok(!!checkPuzzle(PUZZLES.p11, wrongs.p11).nudge, 'p11 nudges when the 30 A fuse is used');
  ok(checkPuzzle(PUZZLES.p9, 'elias ward').ok && checkPuzzle(PUZZLES.p9, ' Elias ').ok, 'p9 is case/space tolerant');
  ok(checkPuzzle(PUZZLES.p4, 'ember').ok, 'p4 is case tolerant');

  console.log('— Full playthrough via the store');
  const actionsHere = () => {
    const room = ROOMS[G().room];
    const out: { hs: string; label: string; a: any }[] = [];
    for (const h of room.hotspots) {
      if (!check(h.when, cs())) continue;
      const st = h.states.find((s) => check(s.when, cs()));
      for (const a of st?.actions ?? []) {
        if (!check((a as any).when, cs())) continue;
        if (a.type === 'effect' && !a.repeatable && G().flags[`done:${a.id}`]) continue;
        out.push({ hs: h.id, label: a.label, a });
      }
    }
    return out;
  };
  const act = (hs: string, labelPart: string) => {
    const found = actionsHere().find((x) => x.hs === hs && x.label.toLowerCase().includes(labelPart.toLowerCase()));
    ok(!!found, `[${G().room}] action “${labelPart}” on ${hs} is available`);
    if (found) G().runAction(found.a);
    G().showDoc(null);
  };
  const solveVia = (hs: string, pid: string, needs: string[] = []) => {
    const found = actionsHere().find((x) => x.hs === hs && x.a.type === 'puzzle' && x.a.puzzle === pid);
    ok(!!found, `[${G().room}] puzzle ${pid} reachable from ${hs}`);
    needs.forEach((c) => ok(G().clues.includes(c) || G().items.includes(c), `${pid}: player holds ${c} before solving`));
    const def = PUZZLES[pid];
    const ans = Array.isArray(def.solution) && typeof def.solution[0] === 'string' && ['code', 'cameras', 'text'].includes(def.type) ? def.solution[0] : def.solution;
    G().openPuzzle(pid);
    ok(G().submitPuzzle(pid, ans).ok, `${pid} accepts its solution`);
    G().openPuzzle(null);
  };
  const use = (hs: string, item: string) => {
    ok(G().items.includes(item), `holding ${item}`);
    G().useItem(hs, item);
  };

  G().newGame();
  G().beginPlay();
  ok(G().room === 'r1' && G().clues.includes('c-voice'), 'starts in r1 with the voice clue');
  ok(!check(ROOMS.r2.unlock, cs()), 'r2 locked at start');
  // Room 1
  act('diary', 'last page');
  solveVia('clock', 'p1', ['diary-last']);
  ok(G().items.includes('brass-key'), 'p1 gives brass key');
  use('nightstand', 'brass-key');
  ok(G().items.includes('pages') && !G().items.includes('brass-key'), 'drawer gives pages, consumes key');
  act('phone', 'message');
  solveVia('diary', 'p2', ['pages']);
  ok(['d1', 'd2', 'd3', 'd4', 'd5'].every((d) => G().clues.includes(d)), 'diary pages recorded in journal');
  act('frame', 'Turn');
  act('coat', 'lining');
  act('bed', 'mattress');
  solveVia('door1', 'p3', ['diary-date', 'phone-1']);
  act('door1', 'hallway');
  ok(G().room === 'r2', 'entered r2');
  // Room 2
  act('desk', 'receipt');
  act('desk', 'blotter');
  act('cipher', 'Read');
  act('board', 'Read');
  act('lamp', 'Tip');
  solveVia('cabinet', 'p4', ['c-cipher', 'm-fire']);
  ok(G().items.includes('photo-b'), 'cabinet gives photo half');
  ok(G().combine('photo-a', 'photo-b') && G().items.includes('photo'), 'photo halves combine');
  solveVia('desk', 'p5', ['c-elec']);
  solveVia('safe', 'p6', ['c-notes']);
  use('door2', 'observation-key');
  act('door2', 'observation');
  ok(G().room === 'r3', 'entered r3');
  // Room 3
  act('cameras', 'housings');
  act('mixer', 'Pry');
  solveVia('reel', 'p7', ['tape']);
  ok(G().flags.cams, 'cameras powered after p7');
  solveVia('terminal', 'p8');
  act('glass', 'Keep looking');
  solveVia('terminal', 'p9', ['coat-tag', 'c-wallet', 'c-feeds']);
  act('door3', 'cellar');
  ok(G().room === 'r4', 'entered r4');
  // Room 4
  act('stairs', 'Count');
  act('plaque', 'Read');
  solveVia('panel', 'p10', ['c-rules', 'c-stairs', 'c-inspect']);
  act('heater', 'Reach');
  solveVia('fusebox', 'p11', ['c-inspect']);
  solveVia('levers', 'p12', ['c-cam-symbols', 'c-feeds']);
  act('door4', 'Climb');
  ok(G().room === 'r5', 'entered r5');
  // Room 5
  ok(MEMORY_IDS.every((m) => G().clues.includes(m)), 'all memories collected before reconstruction');
  solveVia('table', 'p13');
  ok(Object.keys(G().solved).length === 13, 'all 13 puzzles solved');
  act('door5', 'door');
  ok(G().decision, 'decision opens');

  console.log('— Save / load');
  saveNow();
  const before = JSON.stringify({ s: G().solved, i: G().items, c: G().clues, r: G().room });
  G().quitToMenu();
  ok(G().screen === 'menu', 'back to menu');
  ok(G().continueGame(), 'continue loads');
  ok(JSON.stringify({ s: G().solved, i: G().items, c: G().clues, r: G().room }) === before, 'state identical after load');
  // Map travel back to an earlier room and forward again
  G().enterRoom('r1');
  ok(G().room === 'r1', 'can travel back to r1');
  G().enterRoom('r5');
  ok(G().room === 'r5', 'can travel to r5');
  // Corrupt save must not crash
  mem['silent-room/save/v1'] = '{"room":"r9","solved":{"pX":true,"p1":true},"items":[1,"tape"],"flags":"bad"}';
  G().quitToMenu();
  mem['silent-room/save/v1'] = '{"room":"r9","solved":{"pX":true,"p1":true},"items":[1,"tape"],"flags":"bad"}';
  ok(G().continueGame() && G().room === 'r1' && G().solved.p1 && !G().solved.pX, 'corrupt save is sanitised');

  console.log('— Endings');
  ok(!canRelease({ clues: G().clues, threads: [] }), 'release locked without threads');
  const allThreadKeys = THREADS.map((t) => [t.a, t.b].sort().join('|'));
  ok(canRelease({ clues: ['letter-1', 'letter-2', 'letter-3', 'letter-4'], threads: allThreadKeys.slice(0, 4) }), 'release with letters + 4 threads');
  ok(!canRelease({ clues: ['letter-1', 'letter-2', 'letter-3'], threads: allThreadKeys }), 'release needs every letter');
  // Threads
  G().newGame(); G().beginPlay();
  ok(G().linkThread('coat-tag', 'c-wallet') === 'new', 'valid thread links');
  ok(G().linkThread('c-wallet', 'coat-tag') === 'known', 'thread is symmetric/dedup');
  ok(G().linkThread('coat-tag', 'd1') === 'none', 'invalid thread rejected');
  for (const e of ['denial', 'acceptance', 'release'] as const) {
    G().newGame(); G().beginPlay();
    G().finish(e);
    ok(G().screen === 'ending' && G().ending === e, `ending ${e} reachable`);
  }
  ok(G().endings.length === 3, 'endings recorded');

  console.log('— Vietnamese (vi)');
  const i18n = await import('../src/game/i18n');
  const { VI_CIPHER_PLAIN } = await import('../src/game/i18n/vi');
  const { UI } = await import('../src/game/i18n/ui');
  const story = await import('../src/game/data/story');
  const dataNow = () => JSON.stringify({ ITEMS, CLUES, PUZZLES, ROOMS, i: story.INTRO_LINES, r: story.RECIPES, t: story.THREADS, e: story.ENDINGS, c: story.CREDITS });
  const enBefore = dataNow();
  const enObj = JSON.parse(enBefore);

  i18n.applyLanguage('vi');
  const viObj = JSON.parse(dataNow());
  // Every player-facing string must be translated (differs from English).
  const TEXT_KEYS = new Set(['name', 'text', 'title', 'subtitle', 'label', 'message', 'prompt', 'reveal', 'insight', 'instruction', 'place', 'tag']);
  const LIST_KEYS = new Set(['wrong', 'hints', 'body']);
  const untranslated: string[] = [];
  const walk = (en: any, vi: any, path: string, parentKey = '') => {
    if (typeof en === 'string') {
      const isText = TEXT_KEYS.has(parentKey) || LIST_KEYS.has(parentKey) || /^\.(i|c)\[/.test(path) || (parentKey === 'kind' && path.startsWith('.PUZZLES'));
      const SAME_IN_VI = new Set(['Logic', 'React · TypeScript · Zustand · Framer Motion', 'Cormorant Garamond · IBM Plex Mono']);
      if (isText && en === vi && /[a-z]{3}/.test(en) && !SAME_IN_VI.has(en)) untranslated.push(`${path} = “${en.slice(0, 50)}”`);
      return;
    }
    if (Array.isArray(en)) en.forEach((v, i) => walk(v, vi?.[i], `${path}[${i}]`, LIST_KEYS.has(parentKey) ? parentKey : parentKey));
    else if (en && typeof en === 'object') for (const k of Object.keys(en)) walk(en[k], vi?.[k], `${path}.${k}`, k);
  };
  walk(enObj, viObj, '');
  ok(untranslated.length === 0, `all player-facing text translated (${untranslated.length} missing)`);
  untranslated.slice(0, 15).forEach((u) => console.error('    untranslated: ' + u));
  ok(caesar(PUZZLES.p4.config.text, -CIPHER_SHIFT) === VI_CIPHER_PLAIN, 'vi cipher decodes with shift 14');
  ok(checkPuzzle(PUZZLES.p4, 'than').ok && checkPuzzle(PUZZLES.p4, 'hồng').ok, 'vi cipher accepts THAN / HỒNG');
  ok(!checkPuzzle(PUZZLES.p4, 'EMBER').ok && !!checkPuzzle(PUZZLES.p4, 'khói').nudge, 'vi cipher rejects EMBER, nudges KHÓI');
  ok(Object.keys(PUZZLES.p4.nudges ?? {}).every((k) => k.length === PUZZLES.p4.config.letters), 'vi cipher nudges are typeable (fit the lock)');
  ok(PUZZLES.p4.solution.every((s: string) => s.length === PUZZLES.p4.config.letters), 'vi cipher answers fit the lock length');
  ok(CLUES['c-rules'].text.split(/(?=\d\. )/).slice(1).length === 6, 'vi plaque has 6 numbered rules');
  ok(Object.entries(loads).every(([k, w]) => CLUES['c-inspect'].text.includes(PUZZLES.p11.config.labels[k]) && CLUES['c-inspect'].text.includes(`${w} W`)), 'vi inspection report matches fuse labels and loads');
  ok(PUZZLES.p8.config.feeds.every((f: any) => typeof f.time === 'string' && f.cam), 'vi feeds keep camera data');
  ok(checkPuzzle(PUZZLES.p9, 'Elias Ward').ok && !!checkPuzzle(PUZZLES.p9, 'nora').nudge, 'vi identity puzzle works');
  ok(checkPuzzle(PUZZLES.p1, PUZZLES.p1.solution).ok && checkPuzzle(PUZZLES.p13, PUZZLES.p13.solution).ok, 'vi keeps solutions of language-neutral puzzles');
  ok(Object.keys(UI.en).every((k) => (UI.vi as any)[k] && ((UI.vi as any)[k] !== (UI.en as any)[k] || /^[A-Z ·\d{}/]+$/.test((UI.en as any)[k]))), 'every UI string has a vi translation');
  ok(i18n.t('toast.added', { title: 'X' }).startsWith('Đã ghi'), 't() uses the active language');

  i18n.applyLanguage('en');
  ok(dataNow() === enBefore, 'switching back to English restores every string exactly');
  ok(checkPuzzle(PUZZLES.p4, 'ember').ok, 'English cipher works again after switching back');

  console.log(`\n${passes} checks passed, ${failures} failed.`);
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
