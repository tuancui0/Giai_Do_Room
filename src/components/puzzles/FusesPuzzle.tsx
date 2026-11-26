import { useRef, useState } from 'react';
import { t } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';
import { audio } from '../../game/audio';

interface Fuse { id: string; amps: number }

/**
 * Drag fuses from the tin into sockets (pointer events → works with mouse and touch).
 * Tap-to-select then tap-a-socket also works, for precision and accessibility.
 */
export function FusesPuzzle({ def, submit }: PuzzleProps) {
  const sockets: string[] = def.config.sockets;
  const fuses: Fuse[] = def.config.fuses;
  const [placed, setPlaced] = useState<Record<string, string | null>>(Object.fromEntries(sockets.map((s) => [s, null])));
  const [held, setHeld] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null);
  const moved = useRef(false);

  const inSocket = (fid: string) => Object.entries(placed).find(([, f]) => f === fid)?.[0] ?? null;
  const amps = (fid: string | null) => fuses.find((f) => f.id === fid)?.amps ?? null;

  const put = (fid: string, socket: string | null) => {
    setPlaced((p) => {
      const next = { ...p };
      for (const k of Object.keys(next)) if (next[k] === fid) next[k] = null;
      if (socket) next[socket] = fid;
      return next;
    });
    audio.sfx('click');
    setHeld(null);
  };

  const onDown = (e: React.PointerEvent, fid: string) => {
    moved.current = false;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    setDrag({ id: fid, x: e.clientX, y: e.clientY });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 4) moved.current = true;
    setDrag({ ...drag, x: e.clientX, y: e.clientY });
  };
  const onUp = (e: React.PointerEvent) => {
    if (!drag) return;
    const fid = drag.id;
    setDrag(null);
    if (!moved.current) { setHeld((h) => (h === fid ? null : fid)); return; }
    const el = document.elementsFromPoint(e.clientX, e.clientY).find((n) => (n as HTMLElement).dataset?.socket || (n as HTMLElement).dataset?.tin);
    const socket = (el as HTMLElement | undefined)?.dataset.socket ?? null;
    if (el) put(fid, socket);
  };

  const chip = (f: Fuse, ghost = false) => (
    <span className={`inline-flex items-center justify-center w-16 h-8 font-mono text-[13px] border ${f.amps === 30 ? 'border-[#8a6d3b] text-[#e0c48f]' : 'border-white/30 text-frost'} ${ghost ? 'opacity-30' : ''} bg-ash`}>
      {f.amps} A
    </span>
  );

  const loose = fuses.filter((f) => !inSocket(f.id));

  return (
    <div className="select-none" onPointerMove={onMove} onPointerUp={onUp}>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {sockets.map((s) => {
          const fid = placed[s];
          return (
            <button key={s} data-socket={s} onClick={() => held && put(held, s)}
              className={`p-3 border flex flex-col items-center gap-2 transition-colors ${held ? 'border-ember/60 hover:bg-blood/10' : 'border-white/10'}`}>
              <span className="label !tracking-[.2em]" data-socket={s}>{def.config.labels?.[s] ?? s}</span>
              <span data-socket={s} className="w-20 h-10 border border-dashed border-white/15 flex items-center justify-center">
                {fid && (
                  <span onPointerDown={(e) => { e.stopPropagation(); onDown(e, fid); }} onClick={(e) => e.stopPropagation()} className="touch-none cursor-grab">
                    {chip(fuses.find((f) => f.id === fid)!, drag?.id === fid && moved.current)}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div data-tin="1" className="mt-5 p-4 border border-white/10 bg-black/40 min-h-[4.5rem]" onClick={() => held && put(held, null)}>
        <div className="label mb-2" data-tin="1">{t('fuses.tin')}</div>
        <div className="flex flex-wrap gap-2" data-tin="1">
          {loose.map((f) => (
            <span key={f.id} onPointerDown={(e) => onDown(e, f.id)} onClick={(e) => e.stopPropagation()}
              className={`touch-none cursor-grab ${held === f.id ? 'ring-1 ring-ember' : ''}`}>
              {chip(f, drag?.id === f.id && moved.current)}
            </span>
          ))}
          {loose.length === 0 && <span className="text-[11px] text-dim" data-tin="1">{t('fuses.empty')}</span>}
        </div>
      </div>

      {drag && moved.current && (
        <div className="fixed pointer-events-none z-[100]" style={{ left: drag.x - 32, top: drag.y - 16 }}>
          {chip(fuses.find((f) => f.id === drag.id)!)}
        </div>
      )}

      <div className="mt-4 flex justify-end">
        <button className="btn btn-red" disabled={Object.values(placed).some((v) => !v)}
          onClick={() => submit(Object.fromEntries(sockets.map((s) => [s, amps(placed[s])])))}>
          {t('fuses.submit')}
        </button>
      </div>
    </div>
  );
}
