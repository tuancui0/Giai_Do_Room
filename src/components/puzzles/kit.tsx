import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import type { Dir } from '../../game/mechanics';
import { t } from '../../game/i18n';

/** Arrow keys / WASD → direction. Ignores keys while typing in an input. */
export function useArrowKeys(onDir: (d: Dir) => void, extra?: Record<string, () => void>) {
  const cb = useRef(onDir);
  const ex = useRef(extra);
  cb.current = onDir;
  ex.current = extra;
  useEffect(() => {
    const map: Record<string, Dir> = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R', w: 'U', s: 'D', a: 'L', d: 'R' };
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      const fn = ex.current?.[e.key];
      if (fn) { e.preventDefault(); fn(); return; }
      const d = map[e.key];
      if (d) { e.preventDefault(); cb.current(d); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);
}

/** Swipe on an element → direction (touch and mouse). */
export function useSwipe(ref: RefObject<HTMLElement | SVGElement>, onDir: (d: Dir) => void) {
  const cb = useRef(onDir);
  cb.current = onDir;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let sx = 0, sy = 0, on = false;
    const down = (e: PointerEvent) => { on = true; sx = e.clientX; sy = e.clientY; };
    const up = (e: PointerEvent) => {
      if (!on) return;
      on = false;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      cb.current(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : dy > 0 ? 'D' : 'U');
    };
    el.addEventListener('pointerdown', down as EventListener);
    window.addEventListener('pointerup', up);
    return () => { el.removeEventListener('pointerdown', down as EventListener); window.removeEventListener('pointerup', up); };
  }, [ref]);
}

export function DPad({ onDir, onWait }: { onDir: (d: Dir) => void; onWait?: () => void }) {
  const b = 'btn !p-0 w-12 h-12 !text-base';
  return (
    <div className="grid grid-cols-3 gap-1 w-[9.5rem] select-none" aria-label="D-pad">
      <span />
      <button className={b} onClick={() => onDir('U')} aria-label={t('pad.up')}>▲</button>
      <span />
      <button className={b} onClick={() => onDir('L')} aria-label={t('pad.left')}>◀</button>
      {onWait ? <button className={`${b} !text-[10px]`} onClick={onWait} aria-label={t('pad.wait')}>●</button> : <span />}
      <button className={b} onClick={() => onDir('R')} aria-label={t('pad.right')}>▶</button>
      <span />
      <button className={b} onClick={() => onDir('D')} aria-label={t('pad.down')}>▼</button>
      <span />
    </div>
  );
}

/** One-line progress readout with a small bar. */
export function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3 text-[11px] tracking-[.12em] text-bone/80" aria-live="polite">
      <span className="relative w-24 h-1 bg-white/10 overflow-hidden">
        <span className="absolute inset-y-0 left-0 bg-ember transition-[width] duration-300" style={{ width: `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%` }} />
      </span>
      <span>{label}</span>
    </div>
  );
}

export function Toolbar({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-3 mt-4">{children}</div>;
}

/** Square-cell grid drawn with CSS grid; `cell(i)` renders each cell. */
export function GridBoard({ w, h, cell, max = 22 }: { w: number; h: number; cell: (i: number) => ReactNode; max?: number }) {
  return (
    <div className="grid gap-[2px] mx-auto bg-white/5 p-[2px] select-none touch-none"
      style={{ gridTemplateColumns: `repeat(${w}, minmax(0, 1fr))`, width: `min(100%, ${w * 3.2}rem, ${max}rem)` }}>
      {Array.from({ length: w * h }, (_, i) => <div key={i} className="relative aspect-square">{cell(i)}</div>)}
    </div>
  );
}
