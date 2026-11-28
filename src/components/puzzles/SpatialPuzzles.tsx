import { useCallback, useEffect, useRef, useState } from 'react';
import type { PuzzleProps } from './PuzzleHost';
import * as M from '../../game/mechanics';
import { t } from '../../game/i18n';
import { audio } from '../../game/audio';
import { Progress, Toolbar, useArrowKeys } from './kit';
import { KeyholeArt, PhotoArt } from './art';

/* ═══════════ Timing — stop the spinning hands on their red marks ═══════════ */
export function TimingPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.TimingCfg;
  const [locked, setLocked] = useState<(number | null)[]>(cfg.hands.map(() => null));
  const active = locked.findIndex((v) => v === null);
  const handRefs = useRef<(SVGGElement | null)[]>([]);
  const angles = useRef(cfg.hands.map((h) => h.start));
  const last = useRef(performance.now());

  useEffect(() => {
    let raf = 0;
    const tick = (now: number) => {
      const dt = (now - last.current) / 1000;
      last.current = now;
      cfg.hands.forEach((h, i) => {
        if (locked[i] !== null) return;
        if (i !== active) return; // only the active hand moves
        angles.current[i] = (angles.current[i] + h.speed * dt + 360) % 360;
      });
      angles.current.forEach((a, i) => handRefs.current[i]?.setAttribute('transform', `rotate(${locked[i] ?? a} 100 100)`));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [locked, active, cfg]);

  const stop = useCallback(() => {
    if (active < 0) return;
    const a = angles.current[active];
    const h = cfg.hands[active];
    if (M.angDiff(a, h.target) <= cfg.tolerance) {
      audio.sfx('thud');
      const next = locked.map((v, i) => (i === active ? h.target : v));
      setLocked(next);
      if (next.every((v) => v !== null)) setTimeout(() => submit(next), 300);
    } else {
      submit(locked); // registers a miss
    }
  }, [active, cfg, locked, submit]);

  useArrowKeys(() => {}, { ' ': stop, Enter: stop });

  const mark = (deg: number, r1: number, r2: number) => {
    const a = (deg * Math.PI) / 180;
    return <line x1={100 + Math.sin(a) * r1} y1={100 - Math.cos(a) * r1} x2={100 + Math.sin(a) * r2} y2={100 - Math.cos(a) * r2} stroke="#a3161e" strokeWidth="5" strokeLinecap="round" />;
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 200 200" className="w-60 h-60 cursor-pointer" onClick={stop} role="img" aria-label={def.title}>
        <circle cx="100" cy="100" r="92" fill="#0c0d10" stroke="rgba(217,221,227,.35)" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={100 + Math.sin(a) * 78} y1={100 - Math.cos(a) * 78} x2={100 + Math.sin(a) * 86} y2={100 - Math.cos(a) * 86} stroke="rgba(217,221,227,.5)" />;
        })}
        {/* red target marks: outer for the minute hand, inner for the hour hand */}
        {mark(cfg.hands[0].target, 80, 92)}
        {mark(cfg.hands[1].target, 44, 56)}
        <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(217,221,227,.12)" strokeDasharray="2 4" />
        {cfg.hands.map((h, i) => (
          <g key={i} ref={(el) => { handRefs.current[i] = el; }}>
            <line x1="100" y1="100" x2="100" y2={h.kind === 'minute' ? 14 : 48} stroke={locked[i] !== null ? '#a3161e' : i === active ? '#eef2f7' : 'rgba(217,221,227,.4)'} strokeWidth={h.kind === 'minute' ? 3 : 6} strokeLinecap="round" />
          </g>
        ))}
        <circle cx="100" cy="100" r="5" fill="#eef2f7" />
      </svg>
      <button className="btn btn-red !px-10 !py-3 !text-sm" onClick={stop} disabled={active < 0} autoFocus>{t('timing.stop')}</button>
      <Progress label={t('timing.progress', { n: locked.filter((v) => v !== null).length, m: cfg.hands.length })} value={locked.filter((v) => v !== null).length / cfg.hands.length} />
    </div>
  );
}

/* ═══════════ Sliding tiles — rebuild the photograph ═══════════ */
export function SlidingPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.SlidingCfg;
  const n = cfg.size;
  const [tiles, setTiles] = useState(() => M.slidingStart(cfg));
  const [moves, setMoves] = useState(0);
  const won = M.slidingWin(tiles);

  const tap = (pos: number) => {
    if (won) return;
    const next = M.slidingMove(tiles, n, pos);
    if (!next) return;
    audio.sfx('click');
    setTiles(next);
    setMoves((m) => m + 1);
    if (M.slidingWin(next)) setTimeout(() => submit(next), 500);
  };
  // Arrow keys move the tile that sits on that side of the gap into it.
  useArrowKeys((d) => {
    const b = tiles.indexOf(n * n - 1);
    const [dx, dy] = M.DV[d];
    const x = (b % n) - dx, y = Math.floor(b / n) - dy;
    if (x >= 0 && y >= 0 && x < n && y < n) tap(y * n + x);
  });
  const correct = tiles.filter((v, i) => v === i).length;
  const unit = 300 / n;

  return (
    <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start justify-center">
      <div className="grid gap-[3px] bg-black p-[3px] w-[min(100%,20rem)] select-none" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
        {tiles.map((tile, pos) => {
          const blank = tile === n * n - 1 && !won;
          return (
            <button key={pos} onClick={() => tap(pos)} disabled={blank} aria-label={`${tile + 1}`}
              className={`aspect-square relative transition-transform duration-150 ${blank ? 'bg-ink' : 'hover:brightness-110 active:scale-[.97]'}`}>
              {!blank && (
                <svg viewBox={`${(tile % n) * unit} ${Math.floor(tile / n) * unit} ${unit} ${unit}`} className="absolute inset-0 w-full h-full"><PhotoArt /></svg>
              )}
            </button>
          );
        })}
      </div>
      <div className="flex flex-col items-center gap-3">
        <div className="label">{t('sliding.reference')}</div>
        <svg viewBox="0 0 300 300" className="w-24 h-24 opacity-80 border border-white/10"><PhotoArt /></svg>
        <Progress label={t('sliding.moves', { n: moves })} value={correct / (n * n)} />
        <button className="btn !py-1" onClick={() => { setTiles(M.slidingStart(cfg)); setMoves(0); }}>{t('puzzle.reset')}</button>
      </div>
    </div>
  );
}

/* ═══════════ Rings — turn three linked rings until the keyhole lines up ═══════════ */
const RING_R = [[78, 112], [44, 78], [0, 44]] as const; // outer, middle, inner
export function RingsPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.RingsCfg;
  const [off, setOff] = useState<number[]>(cfg.start);
  const won = M.ringsWin(off);
  const turn = (i: number) => {
    if (won) return;
    audio.sfx('click');
    const next = M.ringsClick(cfg, off, i);
    setOff(next);
    if (M.ringsWin(next)) setTimeout(() => submit(next), 600);
  };
  const names = [t('rings.outer'), t('rings.middle'), t('rings.inner')];
  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 240 240" className="w-64 h-64 select-none">
        <defs>
          {RING_R.map(([r0, r1], i) => (
            <clipPath key={i} id={`ring${i}`}>
              <path fillRule="evenodd" d={`M${120 - r1} 120 a${r1} ${r1} 0 1 0 ${r1 * 2} 0 a${r1} ${r1} 0 1 0 ${-r1 * 2} 0 ${r0 > 0 ? `M${120 - r0} 120 a${r0} ${r0} 0 1 0 ${r0 * 2} 0 a${r0} ${r0} 0 1 0 ${-r0 * 2} 0` : ''}`} />
            </clipPath>
          ))}
        </defs>
        {RING_R.map((_, i) => (
          <g key={i} clipPath={`url(#ring${i})`} onClick={() => turn(i)} className="cursor-pointer">
            <g style={{ transform: `rotate(${off[i] * (360 / cfg.steps)}deg)`, transformOrigin: '120px 120px', transition: 'transform .35s cubic-bezier(.2,.7,.2,1)' }}>
              <KeyholeArt />
            </g>
          </g>
        ))}
        {RING_R.map(([, r1], i) => <circle key={i} cx="120" cy="120" r={r1} fill="none" stroke={off[i] === 0 ? '#a3161e' : 'rgba(217,221,227,.25)'} strokeWidth="2" pointerEvents="none" />)}
        <path d="M120 0 l6 -0 l-6 10 l-6 -10 z" fill="#eef2f7" transform="translate(0,2)" />
      </svg>
      <div className="flex flex-wrap justify-center gap-2">
        {names.map((nm, i) => (
          <button key={i} className="btn" onClick={() => turn(i)}>
            ↻ {nm}
            <span className="text-[9px] text-dim normal-case tracking-normal">{cfg.links[i].length > 1 ? `+${names[cfg.links[i][1]].toLowerCase()}` : ''}</span>
          </button>
        ))}
      </div>
      <Progress label={t('rings.progress', { n: off.filter((o) => o === 0).length, m: off.length })} value={off.filter((o) => o === 0).length / off.length} />
    </div>
  );
}

/* ═══════════ Perspective — find the one spot where the threads draw an eye ═══════════ */
export function PerspectivePuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.PerspCfg & { strokes: string[] };
  const [v, setV] = useState(cfg.start);
  const [won, setWon] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const clamp = (n: number) => Math.max(0, Math.min(1, n));

  const move = useCallback((dx: number, dy: number) => {
    if (won) return;
    setV((cur) => {
      const nv = { x: clamp(cur.x + dx), y: clamp(cur.y + dy) };
      if (M.perspWin(cfg, nv)) {
        setWon(true);
        audio.sfx('whisper');
        setTimeout(() => submit(nv), 700);
        return { ...cfg.target };
      }
      return nv;
    });
  }, [cfg, submit, won]);

  useArrowKeys((d) => { const [dx, dy] = M.DV[d]; move(dx * 0.015, dy * 0.015); });

  const dist = Math.hypot(v.x - cfg.target.x, v.y - cfg.target.y);
  const align = Math.max(0, 1 - dist / 0.6);
  const scale = 95; // viewBox units of displacement per unit of view offset (keeps every piece on screen)

  return (
    <div className="flex flex-col items-center gap-3">
      <div ref={box} className="relative w-full max-w-[34rem] aspect-[5/3] bg-[#2a2118] border border-[#5a4630] cursor-grab active:cursor-grabbing touch-none select-none overflow-hidden"
        aria-label={t('persp.area')}
        onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => {
          if (!drag.current || !box.current) return;
          const r = box.current.getBoundingClientRect();
          move((e.clientX - drag.current.x) / r.width * 0.6, (e.clientY - drag.current.y) / r.height * 0.6);
          drag.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={() => { drag.current = null; }}>
        {/* cork texture */}
        <svg viewBox="0 0 200 120" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 47) % 200} cy={(i * 29) % 120} r=".8" fill="#5a4630" />)}
        </svg>
        <svg viewBox="0 0 200 120" className="absolute inset-0 w-full h-full">
          {cfg.strokes.map((d, i) => {
            const o = M.perspOffset(cfg, i, v);
            return (
              <g key={i} transform={`translate(${o.dx * scale} ${o.dy * scale})`}>
                <path d={d} fill="none" stroke={won ? '#ff3b45' : '#b3242c'} strokeWidth={won ? 3 : 2.2} strokeLinecap="round" />
                <circle cx={Number(d.split(/[ ML]/).filter(Boolean)[0])} cy={Number(d.split(/[ ML]/).filter(Boolean)[1])} r="1.8" fill="#d9dde3" />
              </g>
            );
          })}
        </svg>
        {/* the player's viewpoint marker */}
        <div className="absolute w-3 h-3 -ml-1.5 -mt-1.5 rounded-full border border-frost/70 pointer-events-none" style={{ left: `${v.x * 100}%`, top: `${v.y * 100}%` }} />
      </div>
      <Toolbar>
        <Progress label={t('persp.progress', { n: Math.round(align * 100) })} value={align} />
        <button className="btn !py-1" onClick={() => { setV(cfg.start); setWon(false); }}>{t('puzzle.reset')}</button>
      </Toolbar>
    </div>
  );
}

