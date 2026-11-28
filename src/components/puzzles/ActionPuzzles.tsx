import { useRef, useState } from 'react';
import type { PuzzleProps } from './PuzzleHost';
import * as M from '../../game/mechanics';
import { t } from '../../game/i18n';
import { audio } from '../../game/audio';
import { DPad, GridBoard, Progress, Toolbar, useArrowKeys, useSwipe } from './kit';

/* ═══════════ Stealth — cameras turn a quarter after every step ═══════════ */
export function StealthPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.StealthCfg;
  const g = M.parseGrid(cfg.rows);
  const [s, setS] = useState(() => M.stealthInit(cfg));
  const [moves, setMoves] = useState<(M.Dir | 'W')[]>([]);
  const [flash, setFlash] = useState(false);
  const board = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const act = (m: M.Dir | 'W') => {
    if (busy.current || s.won) return;
    const n = M.stealthStep(cfg, s, m);
    if (n === s) { audio.sfx('thud'); return; }
    const mv = [...moves, m];
    setS(n); setMoves(mv);
    audio.sfx('click');
    if (n.won) { busy.current = true; setTimeout(() => submit(mv), 400); }
    else if (n.caught) {
      busy.current = true; setFlash(true);
      submit(mv); // registers the failure + message
      setTimeout(() => { setS(M.stealthInit(cfg)); setMoves([]); setFlash(false); busy.current = false; }, 900);
    }
  };
  useArrowKeys(act, { ' ': () => act('W') });
  useSwipe(board, act);

  const now = M.stealthVision(cfg, s.t);
  const next = M.stealthVision(cfg, s.t + 1);
  const camAt = (i: number) => cfg.cameras.find((c) => c.y * g.w + c.x === i);

  return (
    <div className="flex flex-col items-center gap-3">
      <div ref={board} className={`w-full transition-colors ${flash ? 'bg-blood/40' : ''}`}>
        <GridBoard w={g.w} h={g.h} cell={(i) => {
          const ch = g.cells[i];
          const cam = camAt(i);
          return (
            <div className={`absolute inset-0 flex items-center justify-center text-sm ${ch === '#' ? 'bg-[#2a2e35]' : 'bg-[#101216]'}`}>
              {now.has(i) && <span className="absolute inset-0 bg-ember/45" />}
              {!now.has(i) && next.has(i) && <span className="absolute inset-[3px] border border-dashed border-ember/60" />}
              {ch === 'E' && <span className="text-frost text-lg">▣</span>}
              {cam && (
                <span className="relative text-ember text-base">
                  ●<span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] text-ember/60" style={{ transform: `translateX(-50%) rotate(${((cam.dir + s.t + 1) % 4) * 90}deg)`, transformOrigin: '50% 150%' }}>▲</span>
                </span>
              )}
              {s.pos === i && <span className={`text-lg ${s.caught ? 'text-ember' : 'text-frost'}`}>◆</span>}
            </div>
          );
        }} />
      </div>
      <p className="text-[10px] text-dim text-center">{t('stealth.legend')}</p>
      <Toolbar>
        <DPad onDir={act} onWait={() => act('W')} />
        <div className="flex flex-col gap-2 items-end">
          <Progress label={t('stealth.steps', { n: moves.length })} value={0} />
          <button className="btn !py-1" onClick={() => { setS(M.stealthInit(cfg)); setMoves([]); }}>{t('puzzle.reset')}</button>
        </div>
      </Toolbar>
    </div>
  );
}

/* ═══════════ Pipes — turn the tiles until every bulb is lit ═══════════ */
export function PipesPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.PipesCfg;
  const [rots, setRots] = useState<number[]>(cfg.startRot);
  const done = useRef(false);
  const fed = M.pipesFed(cfg, rots);
  const turn = (i: number) => {
    if (done.current) return;
    audio.sfx('click');
    const next = rots.map((r, k) => (k === i ? (r + 1) % 4 : r));
    setRots(next);
    if (M.pipesWin(cfg, next)) { done.current = true; audio.sfx('buzz'); setTimeout(() => submit(next), 600); }
  };
  const lit = cfg.lamps.filter((l) => fed.has(l)).length;
  return (
    <div className="flex flex-col items-center gap-3">
      <GridBoard w={cfg.w} h={cfg.h} max={20} cell={(i) => {
        const m = M.rotMask(cfg.tiles[i], rots[i]);
        const on = fed.has(i);
        const col = on ? '#f3c96a' : '#59606a';
        const isLamp = cfg.lamps.includes(i), isSrc = i === cfg.source;
        return (
          <button onClick={() => turn(i)} aria-label={t('pipes.tile', { n: i + 1 })} className="absolute inset-0 bg-[#101216] hover:bg-[#171a1f]">
            <svg viewBox="0 0 40 40" className="w-full h-full">
              {m & 1 ? <line x1="20" y1="20" x2="20" y2="0" stroke={col} strokeWidth="6" /> : null}
              {m & 2 ? <line x1="20" y1="20" x2="40" y2="20" stroke={col} strokeWidth="6" /> : null}
              {m & 4 ? <line x1="20" y1="20" x2="20" y2="40" stroke={col} strokeWidth="6" /> : null}
              {m & 8 ? <line x1="20" y1="20" x2="0" y2="20" stroke={col} strokeWidth="6" /> : null}
              <circle cx="20" cy="20" r="3.5" fill={col} />
              {isSrc && <rect x="11" y="11" width="18" height="18" fill="#a3161e" stroke="#f3c96a" strokeWidth="2" />}
              {isLamp && <circle cx="20" cy="20" r="9" fill={on ? '#ffe7a3' : '#1d2026'} stroke={on ? '#f3c96a' : '#59606a'} strokeWidth="2" />}
            </svg>
          </button>
        );
      }} />
      <Toolbar>
        <Progress label={t('pipes.progress', { n: lit, m: cfg.lamps.length })} value={lit / cfg.lamps.length} />
        <button className="btn !py-1" onClick={() => setRots(cfg.startRot)}>{t('puzzle.reset')}</button>
      </Toolbar>
    </div>
  );
}

/* ═══════════ Push — crates onto the marks ═══════════ */
export function PushPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.PushCfg;
  const g = M.parseGrid(cfg.rows);
  const goals = M.pushGoals(cfg);
  const [hist, setHist] = useState<{ s: M.PushState; moves: M.Dir[] }[]>(() => [{ s: M.pushInit(cfg), moves: [] }]);
  const cur = hist[hist.length - 1];
  const board = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  const go = (d: M.Dir) => {
    if (done.current) return;
    const n = M.pushMove(cfg, cur.s, d);
    if (n === cur.s) { audio.sfx('thud'); return; }
    audio.sfx(n.boxes !== cur.s.boxes ? 'thud' : 'click');
    const moves = [...cur.moves, d];
    setHist([...hist, { s: n, moves }]);
    if (M.pushWin(cfg, n)) { done.current = true; audio.sfx('success'); setTimeout(() => submit(moves), 500); }
  };
  const undo = () => { if (hist.length > 1 && !done.current) setHist(hist.slice(0, -1)); };
  useArrowKeys(go, { z: undo, Backspace: undo });
  useSwipe(board, go);
  const placed = cur.s.boxes.filter((b) => goals.includes(b)).length;

  return (
    <div className="flex flex-col items-center gap-3">
      <div ref={board} className="w-full">
        <GridBoard w={g.w} h={g.h} cell={(i) => {
          const wall = g.cells[i] === '#';
          const goal = goals.includes(i);
          const box = cur.s.boxes.includes(i);
          return (
            <div className={`absolute inset-0 flex items-center justify-center ${wall ? 'bg-[#2a2e35]' : 'bg-[#101216]'}`}>
              {goal && <span className="absolute inset-[30%] border-2 border-ember/70 rotate-45" />}
              {box && <span className={`absolute inset-[12%] border-2 ${goal ? 'bg-[#6b4a2c] border-[#e6c55a]' : 'bg-[#4a3a2c] border-[#8a6d3b]'}`}><span className="absolute inset-0 m-auto w-full h-[2px] bg-black/30 top-1/2" /></span>}
              {cur.s.p === i && <span className="relative text-frost text-lg">●</span>}
            </div>
          );
        }} />
      </div>
      <Toolbar>
        <DPad onDir={go} />
        <div className="flex flex-col gap-2 items-end">
          <Progress label={t('push.progress', { n: placed, m: goals.length })} value={placed / goals.length} />
          <span className="text-[10px] text-dim">{t('push.moves', { n: cur.moves.length })}</span>
          <div className="flex gap-2">
            <button className="btn !py-1" onClick={undo} disabled={hist.length < 2}>{t('puzzle.undo')}</button>
            <button className="btn !py-1" onClick={() => setHist([hist[0]])}>{t('puzzle.reset')}</button>
          </div>
        </div>
      </Toolbar>
    </div>
  );
}

/* ═══════════ Ice — the ball slides until it hits a wall ═══════════ */
export function IcePuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.IceCfg;
  const g = M.parseGrid(cfg.rows);
  const [pos, setPos] = useState(() => M.iceStart(cfg));
  const [moves, setMoves] = useState<M.Dir[]>([]);
  const [rolling, setRolling] = useState(0);
  const board = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  const tilt = (d: M.Dir) => {
    if (done.current || rolling) return;
    const r = M.iceSlide(cfg, pos, d);
    if (r.pos === pos) { audio.sfx('thud'); return; }
    const mv = [...moves, d];
    const dur = 90 * (r.path.length - 1);
    setRolling(dur); setPos(r.pos); setMoves(mv);
    setTimeout(() => { setRolling(0); audio.sfx('thud'); }, dur);
    if (r.won) { done.current = true; setTimeout(() => { audio.sfx('success'); submit(mv); }, dur + 200); }
  };
  useArrowKeys(tilt);
  useSwipe(board, tilt);
  const hole = g.cells.indexOf('O');

  return (
    <div className="flex flex-col items-center gap-3">
      <div ref={board} className="relative w-full">
        <GridBoard w={g.w} h={g.h} cell={(i) => (
          <div className={`absolute inset-0 ${g.cells[i] === '#' ? 'bg-[#3a3f47]' : 'bg-[#161a20]'}`}>
            {i === hole && <span className="absolute inset-[22%] rounded-full bg-black border-2 border-ember/70" />}
          </div>
        )} />
        {/* the ball is one element moved with a transition, so it visibly rolls */}
        <div className="pointer-events-none absolute inset-0 mx-auto" style={{ width: `min(100%, ${g.w * 3.2}rem, 22rem)` }}>
          <div className="absolute p-[2px]" style={{
            width: `${100 / g.w}%`, height: `${100 / g.h}%`,
            left: `${(pos % g.w) * (100 / g.w)}%`, top: `${Math.floor(pos / g.w) * (100 / g.h)}%`,
            transition: `left ${rolling}ms linear, top ${rolling}ms linear`,
          }}>
            <span className="block w-[70%] h-[70%] m-[15%] rounded-full bg-gradient-to-br from-white to-[#7c838d] shadow-[0_2px_6px_rgba(0,0,0,.6)]" />
          </div>
        </div>
      </div>
      <Toolbar>
        <DPad onDir={tilt} />
        <div className="flex flex-col gap-2 items-end">
          <span className="text-[11px] text-bone/80">{t('ice.moves', { n: moves.length })}</span>
          <button className="btn !py-1" onClick={() => { if (!rolling && !done.current) { setPos(M.iceStart(cfg)); setMoves([]); } }}>{t('puzzle.reset')}</button>
        </div>
      </Toolbar>
    </div>
  );
}

/* ═══════════ Gravity — turn the box, the flame falls ═══════════ */
export function GravityPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.GravityCfg;
  const g = M.parseGrid(cfg.rows);
  const [s, setS] = useState(() => M.gravityInit(cfg));
  const [angle, setAngle] = useState(0); // cumulative, for smooth rotation
  const [moves, setMoves] = useState<('L' | 'R')[]>([]);
  const busy = useRef(false);

  const turn = (m: 'L' | 'R') => {
    if (busy.current || s.won) return;
    busy.current = true;
    audio.sfx('thud');
    setAngle((a) => a + (m === 'R' ? 90 : -90));
    const n = M.gravityTurn(cfg, s, m);
    const mv = [...moves, m];
    setMoves(mv);
    setTimeout(() => { setS(n); audio.sfx('click'); busy.current = false; if (n.won) { audio.sfx('success'); setTimeout(() => submit(mv), 500); } }, 420);
  };
  useArrowKeys((d) => { if (d === 'L') turn('L'); if (d === 'R') turn('R'); }, { q: () => turn('L'), e: () => turn('R') });
  const exit = g.cells.indexOf('E');

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-[min(100%,18rem)] aspect-square flex items-center justify-center p-6">
        <div className="w-full transition-transform duration-[400ms] ease-out" style={{ transform: `rotate(${angle}deg)` }}>
          <div className="relative border-4 border-[#8a6d3b] bg-[#0c0d10] p-[2px]">
            <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${g.w}, 1fr)` }}>
              {g.cells.map((c, i) => (
                <div key={i} className={`aspect-square relative ${c === '#' ? 'bg-[#3a3f47]' : 'bg-[#15171c]'}`}>
                  {i === exit && <span className="absolute inset-[15%] rounded-sm bg-[#f2ede3] border-b-4 border-[#d58f9a]" />}
                  {i === s.pos && <span className="absolute inset-[22%] rounded-full bg-[#f0b24a] shadow-[0_0_12px_4px_rgba(240,178,74,.6)] transition-all duration-200" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="-mt-4 text-[11px] tracking-[.2em] text-ember" aria-hidden>↓ ↓ ↓</div>
      <Toolbar>
        <div className="flex gap-2">
          <button className="btn !px-5" onClick={() => turn('L')}>{t('gravity.left')}</button>
          <button className="btn !px-5" onClick={() => turn('R')}>{t('gravity.right')}</button>
        </div>
        <div className="flex flex-col gap-2 items-end">
          <span className="text-[11px] text-bone/80">{t('gravity.turns', { n: moves.length })}</span>
          <button className="btn !py-1" onClick={() => { if (!busy.current) { setS(M.gravityInit(cfg)); setAngle(0); setMoves([]); } }}>{t('puzzle.reset')}</button>
        </div>
      </Toolbar>
    </div>
  );
}
