import { useRef, useState } from 'react';
import { t as tr } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';
import { audio } from '../../game/audio';

/** Set the hands: drag the minute hand around the dial, or use the steppers. */
export function ClockPuzzle({ def, submit }: PuzzleProps) {
  const [t, setT] = useState<{ h: number; m: number }>(def.config.start);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const lastM = useRef(t.m);

  const set = (h: number, m: number) => {
    const total = (((h % 12) * 60 + m) % 720 + 720) % 720;
    const nh = Math.floor(total / 60);
    setT({ h: nh === 0 ? 12 : nh, m: total % 60 });
    audio.sfx('click');
  };
  const add = (mins: number) => set(t.h, t.m + mins);

  const onPointer = (e: React.PointerEvent) => {
    if (!dragging.current || !svgRef.current) return;
    const r = svgRef.current.getBoundingClientRect();
    const ang = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2)));
    let m = Math.round(((ang / (Math.PI * 2)) * 60 + 60) % 60) % 60;
    // carry the hour when the minute hand passes 12
    let h = t.h;
    if (lastM.current > 45 && m < 15) h = h + 1;
    else if (lastM.current < 15 && m > 45) h = h - 1;
    lastM.current = m;
    if (m !== t.m || h !== t.h) set(h, m);
  };

  const hourAng = (((t.h % 12) + t.m / 60) / 12) * 360;
  const minAng = (t.m / 60) * 360;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <svg ref={svgRef} viewBox="0 0 200 200" className="w-52 h-52 touch-none cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => { dragging.current = true; lastM.current = t.m; (e.target as Element).setPointerCapture?.(e.pointerId); onPointer(e); }}
        onPointerMove={onPointer}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
        role="img" aria-label={`Clock set to ${t.h}:${pad(t.m)}`}>
        <circle cx="100" cy="100" r="92" fill="#0c0d10" stroke="rgba(217,221,227,.35)" />
        {Array.from({ length: 60 }, (_, i) => {
          const a = (i / 60) * Math.PI * 2;
          const len = i % 5 === 0 ? 10 : 4;
          return <line key={i} x1={100 + Math.sin(a) * 84} y1={100 - Math.cos(a) * 84} x2={100 + Math.sin(a) * (84 - len)} y2={100 - Math.cos(a) * (84 - len)} stroke="rgba(217,221,227,.5)" />;
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const a = ((i + 1) / 12) * Math.PI * 2;
          return <text key={i} x={100 + Math.sin(a) * 62} y={104 - Math.cos(a) * 62} textAnchor="middle" fontSize="12" fill="rgba(217,221,227,.6)" fontFamily="Cormorant Garamond, serif">{i + 1}</text>;
        })}
        <line x1="100" y1="100" x2="100" y2="52" stroke="#eef2f7" strokeWidth="4" strokeLinecap="round" transform={`rotate(${hourAng} 100 100)`} />
        <line x1="100" y1="100" x2="100" y2="24" stroke="#a3161e" strokeWidth="2" strokeLinecap="round" transform={`rotate(${minAng} 100 100)`} />
        <circle cx="100" cy="100" r="4" fill="#eef2f7" />
      </svg>
      <div className="flex-1 w-full space-y-4">
        <div className="font-mono text-4xl text-frost tracking-[.2em] text-center sm:text-left">{t.h}:{pad(t.m)}</div>
        <div className="grid grid-cols-2 gap-2">
          <button className="btn" onClick={() => add(-60)}>{tr('clock.minusHour')}</button>
          <button className="btn" onClick={() => add(60)}>{tr('clock.plusHour')}</button>
          <button className="btn" onClick={() => add(-1)}>{tr('clock.minusMin')}</button>
          <button className="btn" onClick={() => add(1)}>{tr('clock.plusMin')}</button>
          <button className="btn" onClick={() => add(-10)}>{tr('clock.minus10')}</button>
          <button className="btn" onClick={() => add(10)}>{tr('clock.plus10')}</button>
        </div>
        <button className="btn btn-red w-full" onClick={() => submit(t)}>{tr('clock.submit')}</button>
        <p className="text-[11px] text-dim">{tr('clock.help')}</p>
      </div>
    </div>
  );
}
