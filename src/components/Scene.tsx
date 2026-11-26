import { memo, useCallback, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { useShallow } from 'zustand/react/shallow';
import { useGame } from '../game/store';
import { ROOMS } from '../game/data/rooms';
import { check } from '../game/conditions';
import type { CondState, Hotspot, RoomId } from '../game/types';
import { Art, type ArtVariant } from './Art';

export function artVariant(h: Hotspot, _room: RoomId, s: CondState): ArtVariant {
  const p = (id: string) => !!s.solved[id];
  const f = (id: string) => !!s.flags[id];
  switch (h.id) {
    case 'clock': return { stopped: p('p1') };
    case 'clock5': return { stopped: true };
    case 'door1': return { open: p('p3'), alert: !p('p3') };
    case 'door2': return { open: f('door2') };
    case 'door3': return { open: p('p9') };
    case 'door4': case 'back2': case 'back3': return { open: true };
    case 'door5': return { open: false, alert: true };
    case 'nightstand': return { open: f('drawer-open') };
    case 'frame': return { open: f('frame-turned') };
    case 'window': return { alert: p('p8') };
    case 'cabinet': return { open: p('p4') };
    case 'safe': return { open: p('p6') };
    case 'lamp': return { lit: true };
    case 'monitors': case 'terminal': return { on: f('cams') };
    case 'reel': return { on: p('p7') };
    case 'glass': return { alert: p('p7') && !p('p9') };
    case 'mirror5': return { alert: p('p13') };
    case 'panel': return { on: p('p10') };
    case 'fusebox': return { on: p('p11') };
    case 'levers': return { on: p('p12') };
    case 'heater': return { lit: p('p11') };
    case 'table': return { lit: p('p13') };
    default: return {};
  }
}

/** A hotspot "calls" to the player (tiny red dot) when it holds an unsolved puzzle or accepts a held item. */
export function hotspotCalls(h: Hotspot, s: CondState): boolean {
  const st = h.states.find((x) => check(x.when, s));
  const puzzle = st?.actions?.some((a) => a.type === 'puzzle' && !s.solved[a.puzzle] && check(a.when, s));
  const usable = Object.entries(h.uses ?? {}).some(([item, u]) => s.items.includes(item) && !s.flags[`done:${u.id}`] && check(u.when, s));
  const decision = st?.actions?.some((a) => a.type === 'decision');
  return !!(puzzle || usable || decision);
}

const HotspotButton = memo(function HotspotButton({ h, room, s }: { h: Hotspot; room: RoomId; s: CondState }) {
  const open = useGame((g) => g.openInspect);
  const v = artVariant(h, room, s);
  const calls = hotspotCalls(h, s);
  return (
    <button
      className="hotspot"
      style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%` }}
      onClick={() => open(h.id)}
      aria-label={h.name}
    >
      <Art kind={h.art} v={v} />
      {calls && <span className="hs-dot" />}
      <span className="hs-name">{h.name}</span>
    </button>
  );
});

export function useCondState(): CondState {
  return useGame(useShallow((g) => ({ solved: g.solved, items: g.items, clues: g.clues, flags: g.flags, visits: g.visits })));
}

export function Scene({ roomId }: { roomId: RoomId }) {
  const s = useCondState();
  const reduce = useGame((g) => g.settings.reduceEffects);
  const room = ROOMS[roomId];
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number>(0);
  const dark = typeof room.dark === 'function' ? room.dark(s) : room.dark;
  const visible = useMemo(() => room.hotspots.filter((h) => check(h.when, s)), [room, s]);

  // Flashlight follows the pointer; written straight to CSS vars (no React re-render).
  const onMove = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
    });
  }, []);

  return (
    <motion.div
      key={roomId}
      ref={ref}
      className="scene select-none border border-white/5"
      style={{ ['--dark' as string]: String(dark) }}
      onPointerMove={onMove}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="floor" />
      {/* Back-wall seams for depth */}
      <div className="absolute inset-x-0 top-[74%] h-px bg-white/5" />
      <div className="absolute left-[18%] top-0 bottom-[26%] w-px bg-white/[.03]" />
      <div className="absolute right-[14%] top-0 bottom-[26%] w-px bg-white/[.03]" />
      {visible.map((h) => <HotspotButton key={h.id} h={h} room={roomId} s={s} />)}
      <div className="darkness" />
      <div className="vignette" />
      {!reduce && <div className="flicker" />}
      <div className="grain" />
      <div className="absolute left-3 bottom-2 label !text-[9px] opacity-60 pointer-events-none">
        {room.index} · {room.subtitle}
      </div>
    </motion.div>
  );
}
