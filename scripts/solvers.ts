/* Breadth-first solvers used by the verifier to prove every level can be finished
 * and to measure its minimum number of moves. */
import * as M from '../src/game/mechanics';

type Key = string;
function bfs<S, A>(start: S, key: (s: S) => Key, actions: A[], next: (s: S, a: A) => S | null, done: (s: S) => boolean, cap = 400000): A[] | null {
  const seen = new Map<Key, { prev: Key | null; a: A | null }>();
  const k0 = key(start);
  seen.set(k0, { prev: null, a: null });
  const queue: [S, Key][] = [[start, k0]];
  let head = 0;
  while (head < queue.length && seen.size < cap) {
    const [s, k] = queue[head++];
    if (done(s)) {
      const path: A[] = [];
      let cur: Key | null = k;
      while (cur && seen.get(cur)!.prev !== null) { const e: { prev: Key | null; a: A | null } = seen.get(cur)!; path.unshift(e.a as A); cur = e.prev; }
      return path;
    }
    for (const a of actions) {
      const n = next(s, a);
      if (!n) continue;
      const nk = key(n);
      if (seen.has(nk)) continue;
      seen.set(nk, { prev: k, a });
      queue.push([n, nk]);
    }
  }
  return null;
}

export const solveSliding = (c: M.SlidingCfg) => {
  const n = c.size * c.size;
  return bfs(M.slidingStart(c), (t) => t.join(','), Array.from({ length: n }, (_, i) => i), (t, i) => M.slidingMove(t, c.size, i), M.slidingWin);
};
export const solveRings = (c: M.RingsCfg) =>
  bfs(c.start, (o) => o.join(','), c.links.map((_, i) => i), (o, i) => M.ringsClick(c, o, i), M.ringsWin);
export const solveLights = (c: M.LightsCfg) =>
  bfs(M.lightsStart(c), (g) => g.map(Number).join(''), Array.from({ length: c.w * c.h }, (_, i) => i), (g, i) => M.lightsPress(g, c.w, c.h, i), M.lightsWin);
export const solveStealth = (c: M.StealthCfg) =>
  bfs(M.stealthInit(c), (s) => `${s.pos}|${s.t % 4}`, ['U', 'D', 'L', 'R', 'W'] as (M.Dir | 'W')[],
    (s, m) => { const n = M.stealthStep(c, s, m); return n === s || n.caught ? null : n; }, (s) => s.won);
export const solvePush = (c: M.PushCfg) =>
  bfs(M.pushInit(c), (s) => `${s.p}|${[...s.boxes].sort((a, b) => a - b).join(',')}`, ['U', 'D', 'L', 'R'] as M.Dir[],
    (s, d) => { const n = M.pushMove(c, s, d); return n === s ? null : n; }, (s) => M.pushWin(c, s));
export const solveIce = (c: M.IceCfg) =>
  bfs({ pos: M.iceStart(c), won: false }, (s) => `${s.pos}|${s.won}`, ['U', 'D', 'L', 'R'] as M.Dir[],
    (s, d) => { if (s.won) return null; const r = M.iceSlide(c, s.pos, d); return r.pos === s.pos ? null : { pos: r.pos, won: r.won }; }, (s) => s.won);
export const solveGravity = (c: M.GravityCfg) =>
  bfs(M.gravityInit(c), (s) => `${s.pos}|${s.g}`, ['L', 'R'] as ('L' | 'R')[], (s, m) => M.gravityTurn(c, s, m), (s) => s.won);
export function solveMirrors(c: M.MirrorsCfg): { solutions: number; example: M.Mirror[] | null } {
  let solutions = 0; let example: M.Mirror[] | null = null;
  for (let m = 0; m < 1 << c.mirrors.length; m++) {
    const o = c.mirrors.map((_, i) => ((m >> i) & 1 ? '\\' : '/')) as M.Mirror[];
    if (M.mirrorsWin(c, o)) { solutions++; example ??= o; }
  }
  return { solutions, example };
}
export function solvePipes(c: M.PipesCfg): number[] | null {
  // The authored layout (all rotations 0) is the reference solution; return the clicks needed to reach it.
  if (!M.pipesWin(c, c.tiles.map(() => 0))) return null;
  return c.startRot.flatMap((r, i) => Array((4 - (((r % 4) + 4) % 4)) % 4).fill(i));
}
