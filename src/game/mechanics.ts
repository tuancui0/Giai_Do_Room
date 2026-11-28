/**
 * Pure puzzle mechanics. No React, no DOM. The UI calls these to move state,
 * the store calls them to validate an answer, and the verifier calls them to
 * prove every level is solvable.
 */

export type Dir = 'U' | 'D' | 'L' | 'R';
export const DIRS: Dir[] = ['U', 'R', 'D', 'L']; // clockwise
export const DV: Record<Dir, [number, number]> = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };

/** Smallest absolute difference between two angles, in degrees. */
export const angDiff = (a: number, b: number) => Math.abs((((a - b) % 360) + 540) % 360 - 180);

/* ───────── Timing: stop each spinning hand on its red mark ───────── */
export interface TimingCfg { hands: { kind: 'minute' | 'hour'; speed: number; target: number; start: number }[]; tolerance: number }
export const timingWin = (c: TimingCfg, angles: (number | null)[]) =>
  c.hands.every((h, i) => typeof angles[i] === 'number' && angDiff(angles[i] as number, h.target) <= c.tolerance);

/* ───────── Sliding tiles ───────── */
export interface SlidingCfg { size: number; scramble: string }
/** Blank is tile n-1. Moves describe where the blank goes. */
export function slidingStart(c: SlidingCfg): number[] {
  const n = c.size * c.size;
  const tiles = Array.from({ length: n }, (_, i) => i);
  for (const m of c.scramble) {
    const b = tiles.indexOf(n - 1);
    const [dx, dy] = DV[m as Dir];
    const x = (b % c.size) + dx, y = Math.floor(b / c.size) + dy;
    if (x < 0 || y < 0 || x >= c.size || y >= c.size) continue;
    const j = y * c.size + x;
    [tiles[b], tiles[j]] = [tiles[j], tiles[b]];
  }
  return tiles;
}
/** Slide the tile at position `pos` into the blank if adjacent. */
export function slidingMove(tiles: number[], size: number, pos: number): number[] | null {
  const b = tiles.indexOf(size * size - 1);
  const adj = Math.abs((b % size) - (pos % size)) + Math.abs(Math.floor(b / size) - Math.floor(pos / size)) === 1;
  if (!adj) return null;
  const next = [...tiles];
  [next[b], next[pos]] = [next[pos], next[b]];
  return next;
}
export const slidingWin = (tiles: number[]) => tiles.every((v, i) => v === i);

/* ───────── Rotating rings ───────── */
export interface RingsCfg { steps: number; start: number[]; links: number[][] }
export const ringsClick = (c: RingsCfg, off: number[], i: number) =>
  off.map((o, k) => (c.links[i].includes(k) ? (o + 1) % c.steps : o));
export const ringsWin = (off: number[]) => off.every((o) => o === 0);

/* ───────── Perspective (parallax alignment) ───────── */
export interface PerspCfg { target: { x: number; y: number }; start: { x: number; y: number }; tol: number; depths: number[] }
export const perspWin = (c: PerspCfg, v: { x: number; y: number }) => Math.hypot(v.x - c.target.x, v.y - c.target.y) <= c.tol;
/** How far (0..1 of canvas) shard i is displaced at viewpoint v. */
export const perspOffset = (c: PerspCfg, i: number, v: { x: number; y: number }) => ({
  dx: (v.x - c.target.x) * c.depths[i],
  dy: (v.y - c.target.y) * c.depths[i],
});

/* ───────── Jigsaw (place + rotate) ───────── */
export interface JigsawCfg { cols: number; rows: number; startRot: number[] }
export type Slot = { piece: number; rot: number } | null;
export const jigsawWin = (c: JigsawCfg, slots: Slot[]) =>
  slots.length === c.cols * c.rows && slots.every((s, i) => s !== null && s.piece === i && s.rot % 4 === 0);

/* ───────── Shadow projection ───────── */
export interface ShadowCfg { start: { yaw: number; pitch: number }; tol: number; strokes: [number, number, number][][] }
export function project(p: [number, number, number], yaw: number, pitch: number): [number, number] {
  const a = (yaw * Math.PI) / 180, b = (pitch * Math.PI) / 180;
  const x1 = p[0] * Math.cos(a) - p[2] * Math.sin(a);
  const z1 = p[0] * Math.sin(a) + p[2] * Math.cos(a);
  const y2 = p[1] * Math.cos(b) - z1 * Math.sin(b);
  return [x1, y2];
}
export const shadowWin = (c: ShadowCfg, v: { yaw: number; pitch: number }) => angDiff(v.yaw, 0) <= c.tol && angDiff(v.pitch, 0) <= c.tol;

/* ───────── Mirrors & light ───────── */
export type Mirror = '/' | '\\';
export interface MirrorsCfg {
  w: number; h: number; walls: [number, number][];
  source: { x: number; y: number; dir: Dir };
  target: [number, number];
  mirrors: [number, number][];
  start: Mirror[];
}
const REFLECT: Record<Mirror, Record<Dir, Dir>> = {
  '/': { R: 'U', U: 'R', L: 'D', D: 'L' },
  '\\': { R: 'D', D: 'R', L: 'U', U: 'L' },
};
export function traceBeam(c: MirrorsCfg, orient: Mirror[]): { path: [number, number][]; hit: boolean } {
  let x = c.source.x, y = c.source.y, d = c.source.dir;
  const path: [number, number][] = [[x, y]];
  const wall = new Set(c.walls.map(([a, b]) => `${a},${b}`));
  for (let i = 0; i < 200; i++) {
    x += DV[d][0]; y += DV[d][1];
    if (x < 0 || y < 0 || x >= c.w || y >= c.h || wall.has(`${x},${y}`)) return { path, hit: false };
    path.push([x, y]);
    if (x === c.target[0] && y === c.target[1]) return { path, hit: true };
    const m = c.mirrors.findIndex(([a, b]) => a === x && b === y);
    if (m >= 0) d = REFLECT[orient[m]][d];
  }
  return { path, hit: false };
}
export const mirrorsWin = (c: MirrorsCfg, orient: Mirror[]) => traceBeam(c, orient).hit;

/* ───────── Lights (toggle self + neighbours) ───────── */
export interface LightsCfg { w: number; h: number; presses: number[] }
export function lightsPress(g: boolean[], w: number, h: number, i: number): boolean[] {
  const next = [...g];
  const x = i % w, y = Math.floor(i / w);
  for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < w && ny < h) next[ny * w + nx] = !next[ny * w + nx];
  }
  return next;
}
export const lightsStart = (c: LightsCfg) => c.presses.reduce((g, i) => lightsPress(g, c.w, c.h, i), Array(c.w * c.h).fill(true) as boolean[]);
export const lightsWin = (g: boolean[]) => g.every(Boolean);

/* ───────── Grid helpers ───────── */
export interface Grid { w: number; h: number; cells: string[] }
export const parseGrid = (rows: string[]): Grid => ({ w: rows[0].length, h: rows.length, cells: rows.join('').split('') });
export const findAll = (g: Grid, ch: string) => g.cells.flatMap((c, i) => (c === ch ? [i] : []));
const step = (g: Grid, i: number, d: Dir): number | null => {
  const x = (i % g.w) + DV[d][0], y = Math.floor(i / g.w) + DV[d][1];
  return x < 0 || y < 0 || x >= g.w || y >= g.h ? null : y * g.w + x;
};

/* ───────── Stealth: cameras turn clockwise after every step ───────── */
export interface StealthCfg { rows: string[]; cameras: { x: number; y: number; dir: number }[] }
export interface StealthState { pos: number; t: number; caught: boolean; won: boolean }
export function stealthVision(c: StealthCfg, t: number): Set<number> {
  const g = parseGrid(c.rows);
  const seen = new Set<number>();
  for (const cam of c.cameras) {
    const d = DIRS[(cam.dir + t) % 4];
    let i: number | null = cam.y * g.w + cam.x;
    for (;;) {
      i = step(g, i, d);
      if (i === null || g.cells[i] === '#') break;
      seen.add(i);
    }
  }
  return seen;
}
export function stealthInit(c: StealthCfg): StealthState {
  return { pos: findAll(parseGrid(c.rows), 'S')[0], t: 0, caught: false, won: false };
}
/** 'W' waits a turn. Invalid moves (walls, cameras) do nothing. */
export function stealthStep(c: StealthCfg, s: StealthState, m: Dir | 'W'): StealthState {
  if (s.caught || s.won) return s;
  const g = parseGrid(c.rows);
  let pos = s.pos;
  if (m !== 'W') {
    const n = step(g, s.pos, m);
    const isCam = n !== null && c.cameras.some((k) => k.y * g.w + k.x === n);
    if (n === null || g.cells[n] === '#' || isCam) return s;
    pos = n;
  }
  const t = s.t + 1;
  const won = g.cells[pos] === 'E';
  const caught = !won && stealthVision(c, t).has(pos);
  return { pos, t, caught, won };
}
export function stealthReplay(c: StealthCfg, moves: (Dir | 'W')[]): StealthState {
  let s = stealthInit(c);
  for (const m of moves) { s = stealthStep(c, s, m); if (s.caught) return s; }
  return s;
}

/* ───────── Pipes: rotate tiles until every lamp is fed ───────── */
// Openings: N=1, E=2, S=4, W=8
export interface PipesCfg { w: number; h: number; tiles: number[]; startRot: number[]; source: number; lamps: number[] }
export const rotMask = (m: number, r: number) => { r = ((r % 4) + 4) % 4; return ((m << r) | (m >> (4 - r))) & 15; };
const OPEN: Record<Dir, number> = { U: 1, R: 2, D: 4, L: 8 };
const OPP: Record<Dir, Dir> = { U: 'D', D: 'U', L: 'R', R: 'L' };
export function pipesFed(c: PipesCfg, rots: number[]): Set<number> {
  const g: Grid = { w: c.w, h: c.h, cells: [] };
  const mask = (i: number) => rotMask(c.tiles[i], rots[i]);
  const seen = new Set([c.source]);
  const q = [c.source];
  while (q.length) {
    const i = q.shift()!;
    for (const d of DIRS) {
      if (!(mask(i) & OPEN[d])) continue;
      const j = step(g, i, d);
      if (j === null || seen.has(j) || !(mask(j) & OPEN[OPP[d]])) continue;
      seen.add(j); q.push(j);
    }
  }
  return seen;
}
export const pipesWin = (c: PipesCfg, rots: number[]) => { const f = pipesFed(c, rots); return c.lamps.every((l) => f.has(l)); };

/* ───────── Push crates (Sokoban) ───────── */
export interface PushCfg { rows: string[] }
export interface PushState { p: number; boxes: number[] }
export function pushInit(c: PushCfg): PushState {
  const g = parseGrid(c.rows);
  return { p: g.cells.findIndex((ch) => ch === '@' || ch === '+'), boxes: g.cells.flatMap((ch, i) => (ch === '$' || ch === '*' ? [i] : [])) };
}
export const pushGoals = (c: PushCfg) => parseGrid(c.rows).cells.flatMap((ch, i) => ('.*+'.includes(ch) ? [i] : []));
export function pushMove(c: PushCfg, s: PushState, d: Dir): PushState {
  const g = parseGrid(c.rows);
  const n = step(g, s.p, d);
  if (n === null || g.cells[n] === '#') return s;
  const bi = s.boxes.indexOf(n);
  if (bi < 0) return { p: n, boxes: s.boxes };
  const nn = step(g, n, d);
  if (nn === null || g.cells[nn] === '#' || s.boxes.includes(nn)) return s;
  const boxes = [...s.boxes];
  boxes[bi] = nn;
  return { p: n, boxes };
}
export const pushWin = (c: PushCfg, s: PushState) => { const goals = pushGoals(c); return s.boxes.every((b) => goals.includes(b)); };
export const pushReplay = (c: PushCfg, moves: Dir[]) => moves.reduce((s, m) => pushMove(c, s, m), pushInit(c));

/* ───────── Ice: the ball slides until it hits something ───────── */
export interface IceCfg { rows: string[] }
/** Returns the cells passed through; stops on a wall/edge, or drops into the hole 'O'. */
export function iceSlide(c: IceCfg, pos: number, d: Dir): { path: number[]; pos: number; won: boolean } {
  const g = parseGrid(c.rows);
  const path = [pos];
  for (;;) {
    const n = step(g, pos, d);
    if (n === null || g.cells[n] === '#') return { path, pos, won: false };
    pos = n; path.push(n);
    if (g.cells[n] === 'O' || g.cells[n] === 'E') return { path, pos, won: true };
  }
}
export const iceStart = (c: IceCfg) => findAll(parseGrid(c.rows), 'S')[0];
export function iceReplay(c: IceCfg, moves: Dir[]) {
  let pos = iceStart(c);
  for (const m of moves) { const r = iceSlide(c, pos, m); pos = r.pos; if (r.won) return { pos, won: true }; }
  return { pos, won: false };
}

/* ───────── Gravity box: rotate the box, the ball falls ───────── */
export interface GravityCfg { rows: string[] }
export const GRAV: Dir[] = ['D', 'R', 'U', 'L']; // gravity in box coordinates after k clockwise turns
export interface GravityState { pos: number; g: number; won: boolean }
export function gravityFall(c: GravityCfg, s: GravityState): GravityState {
  const r = iceSlide({ rows: c.rows }, s.pos, GRAV[s.g]);
  return { pos: r.pos, g: s.g, won: r.won };
}
export const gravityInit = (c: GravityCfg): GravityState => gravityFall(c, { pos: findAll(parseGrid(c.rows), 'S')[0], g: 0, won: false });
/** 'R' turns the box clockwise, 'L' counter-clockwise. */
export const gravityTurn = (c: GravityCfg, s: GravityState, m: 'L' | 'R'): GravityState =>
  s.won ? s : gravityFall(c, { ...s, g: (s.g + (m === 'R' ? 1 : 3)) % 4 });
export const gravityReplay = (c: GravityCfg, moves: ('L' | 'R')[]) => moves.reduce((s, m) => gravityTurn(c, s, m), gravityInit(c));
