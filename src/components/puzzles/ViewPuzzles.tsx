import { useCallback, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PuzzleProps } from './PuzzleHost';
import * as M from '../../game/mechanics';
import { t } from '../../game/i18n';
import { audio } from '../../game/audio';
import { Progress, Toolbar, useArrowKeys } from './kit';
import { PlanArt } from './art';

/* ═══════════ Jigsaw — place and rotate the floor-plan pieces ═══════════ */
type Piece = { piece: number; rot: number };
export function JigsawPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.JigsawCfg & { tray: number[] };
  const n = cfg.cols * cfg.rows;
  const initial = () => cfg.tray.map((p) => ({ piece: p, rot: cfg.startRot[p] }));
  const [tray, setTray] = useState<Piece[]>(initial);
  const [slots, setSlots] = useState<M.Slot[]>(Array(n).fill(null));
  const [held, setHeld] = useState<number | null>(null); // index in tray
  const done = useRef(false);

  const check = (s: M.Slot[]) => {
    if (!done.current && M.jigsawWin(cfg, s)) { done.current = true; audio.sfx('success'); setTimeout(() => submit(s), 500); }
  };
  const place = (trayIdx: number, slot: number) => {
    const p = tray[trayIdx];
    const nextTray = tray.filter((_, i) => i !== trayIdx);
    const prev = slots[slot];
    if (prev) nextTray.push(prev);
    const nextSlots = slots.map((s, i) => (i === slot ? p : s));
    setTray(nextTray); setSlots(nextSlots); setHeld(null);
    audio.sfx('click');
    check(nextSlots);
  };
  const tapSlot = (slot: number) => {
    if (held !== null) return place(held, slot);
    const s = slots[slot];
    if (!s) return;
    audio.sfx('click');
    const nextSlots = slots.map((x, i) => (i === slot && x ? { ...x, rot: (x.rot + 1) % 4 } : x));
    setSlots(nextSlots);
    check(nextSlots);
  };
  const unplace = (slot: number) => {
    const s = slots[slot];
    if (!s) return;
    setSlots(slots.map((x, i) => (i === slot ? null : x)));
    setTray([...tray, s]);
  };

  const pieceSvg = (p: Piece) => (
    <svg viewBox={`${(p.piece % cfg.cols) * 100} ${Math.floor(p.piece / cfg.cols) * 100} 100 100`} className="w-full h-full block"
      style={{ transform: `rotate(${p.rot * 90}deg)`, transition: 'transform .25s' }}>
      <PlanArt />
    </svg>
  );
  const correct = slots.filter((s, i) => s && s.piece === i && s.rot % 4 === 0).length;

  return (
    <div>
      <div className="grid gap-[3px] bg-black p-[3px] mx-auto w-[min(100%,24rem)]" style={{ gridTemplateColumns: `repeat(${cfg.cols}, 1fr)` }}>
        {slots.map((s, i) => (
          <button key={i} data-slot={i} onClick={() => tapSlot(i)} onContextMenu={(e) => { e.preventDefault(); unplace(i); }}
            aria-label={t('jigsaw.slot', { n: i + 1 })}
            className={`aspect-square relative border border-dashed ${held !== null ? 'border-ember/70' : 'border-white/10'} bg-ink overflow-hidden`}>
            {s && pieceSvg(s)}
          </button>
        ))}
      </div>
      <div className="label mt-4 mb-2">{t('jigsaw.tray')}</div>
      <div className="flex flex-wrap gap-2 min-h-[4.5rem]">
        {tray.map((p, i) => (
          <motion.button key={p.piece} drag dragSnapToOrigin dragMomentum={false} whileDrag={{ scale: 1.08, zIndex: 50 }}
            onDragEnd={(_, info) => {
              const el = document.elementsFromPoint(info.point.x - window.scrollX, info.point.y - window.scrollY).find((x) => (x as HTMLElement).dataset?.slot);
              if (el) place(i, Number((el as HTMLElement).dataset.slot));
            }}
            onTap={() => setHeld(held === i ? null : i)}
            aria-label={t('jigsaw.piece', { n: p.piece + 1 })}
            className={`w-16 h-16 bg-ink touch-none cursor-grab ${held === i ? 'ring-2 ring-ember' : 'ring-1 ring-white/15'}`}>
            {pieceSvg(p)}
          </motion.button>
        ))}
      </div>
      <Toolbar>
        <Progress label={t('jigsaw.progress', { n: correct, m: n })} value={correct / n} />
        <button className="btn !py-1" onClick={() => { setTray(initial()); setSlots(Array(n).fill(null)); setHeld(null); }}>{t('puzzle.reset')}</button>
      </Toolbar>
    </div>
  );
}

/* ═══════════ Shadow — turn the sculpture until its shadow is a key ═══════════ */
export function ShadowPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.ShadowCfg;
  const [v, setV] = useState(cfg.start);
  const [won, setWon] = useState(false);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const turn = useCallback((dyaw: number, dpitch: number) => {
    if (won) return;
    setV((cur) => {
      const nv = { yaw: (cur.yaw + dyaw + 540) % 360 - 180, pitch: (cur.pitch + dpitch + 540) % 360 - 180 };
      if (M.shadowWin(cfg, nv)) {
        setWon(true); audio.sfx('success');
        setTimeout(() => submit(nv), 700);
        return { yaw: 0, pitch: 0 };
      }
      return nv;
    });
  }, [cfg, submit, won]);
  useArrowKeys((d) => turn(d === 'L' ? -3 : d === 'R' ? 3 : 0, d === 'U' ? -3 : d === 'D' ? 3 : 0));

  const path = (yaw: number, pitch: number, s: number, ox: number, oy: number) =>
    cfg.strokes.map((st) => st.map((p, i) => { const [x, y] = M.project(p, yaw, pitch); return `${i ? 'L' : 'M'}${(ox + x * s).toFixed(1)} ${(oy + y * s).toFixed(1)}`; }).join(' '));
  const target = useMemo(() => path(0, 0, 80, 100, 70), []); // eslint-disable-line react-hooks/exhaustive-deps
  const shadow = path(v.yaw, v.pitch, 80, 100, 70);
  const sculpture = path(v.yaw, v.pitch, 46, 100, 172);
  const match = Math.max(0, 1 - (M.angDiff(v.yaw, 0) + M.angDiff(v.pitch, 0)) / 140);

  return (
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 200 220" className="w-full max-w-[22rem] touch-none select-none cursor-grab active:cursor-grabbing"
        aria-label={t('shadow.area')}
        onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; (e.currentTarget as Element).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (!drag.current) return; turn((e.clientX - drag.current.x) * 0.6, (e.clientY - drag.current.y) * 0.6); drag.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={() => { drag.current = null; }}>
        {/* wall */}
        <rect x="8" y="8" width="184" height="124" fill="#d9d4c7" />
        <rect x="8" y="8" width="184" height="124" fill="url(#lampGlow)" />
        <defs><radialGradient id="lampGlow" cx="50%" cy="30%" r="70%"><stop offset="0" stopColor="#fff8e6" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity=".35" /></radialGradient></defs>
        {target.map((d, i) => <path key={`t${i}`} d={d} fill="none" stroke="#a3161e" strokeWidth="5" strokeDasharray="4 4" strokeLinecap="round" opacity=".7" />)}
        {shadow.map((d, i) => <path key={`s${i}`} d={d} fill="none" stroke="#1d1b17" strokeWidth={won ? 6 : 4.5} strokeLinecap="round" strokeLinejoin="round" opacity=".85" />)}
        {/* floor + sculpture on its stand */}
        <rect x="8" y="132" width="184" height="80" fill="#121417" />
        <path d="M100 212 V196 M86 212 H114" stroke="#7c838d" strokeWidth="2" />
        {sculpture.map((d, i) => <path key={`w${i}`} d={d} fill="none" stroke={won ? '#e6c55a' : '#c9cdd3'} strokeWidth="2" strokeLinecap="round" />)}
      </svg>
      <Toolbar>
        <Progress label={t('shadow.progress', { n: Math.round(match * 100) })} value={match} />
        <button className="btn !py-1" onClick={() => { setV(cfg.start); setWon(false); }}>{t('puzzle.reset')}</button>
      </Toolbar>
    </div>
  );
}

/* ═══════════ Mirrors — guide the beam to the sensor ═══════════ */
export function MirrorsPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.MirrorsCfg;
  const [orient, setOrient] = useState<M.Mirror[]>(cfg.start);
  const beam = M.traceBeam(cfg, orient);
  const done = useRef(false);
  const flip = (i: number) => {
    if (done.current) return;
    audio.sfx('click');
    const next = orient.map((o, k) => (k === i ? (o === '/' ? '\\' : '/') : o)) as M.Mirror[];
    setOrient(next);
    if (M.mirrorsWin(cfg, next)) { done.current = true; audio.sfx('buzz'); setTimeout(() => submit(next), 600); }
  };
  const C = 40; // cell size in viewBox units
  const ctr = (x: number) => x * C + C / 2;
  const pts = beam.path.map(([x, y]) => `${ctr(x)},${ctr(y)}`).join(' ');
  const end = beam.path[beam.path.length - 1];
  const [ex, ey] = [ctr(end[0]), ctr(end[1])];

  return (
    <div className="flex flex-col items-center gap-3">
      <svg viewBox={`0 0 ${cfg.w * C} ${cfg.h * C}`} className="w-full max-w-[30rem] select-none bg-[#0b0c0f]">
        {Array.from({ length: cfg.w * cfg.h }, (_, i) => (
          <rect key={i} x={(i % cfg.w) * C + 1} y={Math.floor(i / cfg.w) * C + 1} width={C - 2} height={C - 2} fill="#121417" />
        ))}
        {cfg.walls.map(([x, y]) => <rect key={`w${x}${y}`} x={x * C + 2} y={y * C + 2} width={C - 4} height={C - 4} fill="#2a2e35" stroke="#454b54" />)}
        {/* source lamp */}
        <circle cx={ctr(cfg.source.x)} cy={ctr(cfg.source.y)} r="11" fill="#f3e7c6" />
        {/* sensor */}
        <rect x={cfg.target[0] * C + 8} y={cfg.target[1] * C + 8} width={C - 16} height={C - 16} rx="4" fill={beam.hit ? '#ff3b45' : '#5a0d12'} stroke="#a3161e" strokeWidth="2" />
        {/* beam */}
        <polyline points={pts} fill="none" stroke="#ff6b6b" strokeOpacity=".35" strokeWidth="7" strokeLinejoin="round" />
        <polyline points={pts} fill="none" stroke="#fff1f1" strokeWidth="2" strokeLinejoin="round" />
        <circle cx={ex} cy={ey} r="3" fill="#fff" />
        {cfg.mirrors.map(([x, y], i) => (
          <g key={i} onClick={() => flip(i)} className="cursor-pointer" role="button" aria-label={t('mirrors.mirror', { n: i + 1 })}>
            <rect x={x * C} y={y * C} width={C} height={C} fill="transparent" />
            <line x1={x * C + 7} x2={x * C + C - 7} y1={orient[i] === '/' ? y * C + C - 7 : y * C + 7} y2={orient[i] === '/' ? y * C + 7 : y * C + C - 7}
              stroke="#cfe3f2" strokeWidth="4" strokeLinecap="round" style={{ transition: 'all .2s' }} />
          </g>
        ))}
      </svg>
      <Progress label={beam.hit ? t('mirrors.hit') : t('mirrors.blocked')} value={beam.hit ? 1 : Math.min(0.9, beam.path.length / 14)} />
    </div>
  );
}

/* ═══════════ Lights — switch every screen on ═══════════ */
export function LightsPuzzle({ def, submit }: PuzzleProps) {
  const cfg = def.config as M.LightsCfg;
  const [g, setG] = useState(() => M.lightsStart(cfg));
  const [hover, setHover] = useState<number | null>(null);
  const done = useRef(false);
  const press = (i: number) => {
    if (done.current) return;
    audio.sfx('click');
    const next = M.lightsPress(g, cfg.w, cfg.h, i);
    setG(next);
    if (M.lightsWin(next)) { done.current = true; audio.sfx('buzz'); setTimeout(() => submit(next), 500); }
  };
  const affected = (i: number) => {
    if (hover === null) return false;
    const dx = Math.abs((i % cfg.w) - (hover % cfg.w)), dy = Math.abs(Math.floor(i / cfg.w) - Math.floor(hover / cfg.w));
    return dx + dy <= 1;
  };
  const on = g.filter(Boolean).length;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid gap-2 w-[min(100%,20rem)]" style={{ gridTemplateColumns: `repeat(${cfg.w}, 1fr)` }} onPointerLeave={() => setHover(null)}>
        {g.map((lit, i) => (
          <button key={i} onClick={() => press(i)} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)}
            aria-label={t('lights.screen', { n: i + 1 })} aria-pressed={lit}
            className={`aspect-[4/3] border-2 transition-colors duration-200 ${lit ? 'bg-[#cfe0ee] border-[#e8f2fb] shadow-[0_0_18px_rgba(200,225,245,.45)]' : 'bg-[#0b0d10] border-white/10'} ${affected(i) ? 'outline outline-2 outline-ember outline-offset-2' : ''}`}>
            {lit && <span className="block w-1/2 h-1/2 mx-auto border-b border-[#7c96ad]" />}
          </button>
        ))}
      </div>
      <Toolbar>
        <Progress label={t('lights.progress', { n: on, m: g.length })} value={on / g.length} />
        <button className="btn !py-1" onClick={() => setG(M.lightsStart(cfg))}>{t('puzzle.reset')}</button>
      </Toolbar>
    </div>
  );
}
