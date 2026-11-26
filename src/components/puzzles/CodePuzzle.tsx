import { useEffect, useState } from 'react';
import { t } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';
import { audio } from '../../game/audio';

/** Numeric keypad. For the 'cameras' puzzle the four feeds are shown above it. */
export function CodePuzzle({ def, submit }: PuzzleProps) {
  const len: number = def.config.length;
  const [code, setCode] = useState('');

  const press = (d: string) => {
    audio.sfx('click');
    setCode((c) => (c.length < len ? c + d : c));
  };
  const enter = () => {
    if (code.length !== len) return;
    const res = submit(code);
    if (!res.ok) setCode('');
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') setCode((c) => c.slice(0, -1));
      else if (e.key === 'Enter') enter();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  return (
    <div className="flex flex-col items-center gap-5">
      {def.type === 'cameras' && <Feeds feeds={def.config.feeds} />}
      <div className="flex gap-2" aria-label={t('code.entered')}>
        {Array.from({ length: len }, (_, i) => (
          <span key={i} className={`w-11 h-14 flex items-center justify-center border font-mono text-2xl ${code[i] ? 'border-white/40 text-frost' : 'border-white/10 text-dim'}`}>
            {code[i] ?? '·'}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 w-full max-w-[15rem]">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
          <button key={d} className="btn !py-3 !text-base" onClick={() => press(d)}>{d}</button>
        ))}
        <button className="btn !py-3" onClick={() => setCode((c) => c.slice(0, -1))} aria-label={t('code.delete')}>⌫</button>
        <button className="btn !py-3 !text-base" onClick={() => press('0')}>0</button>
        <button className="btn btn-red !py-3" onClick={enter} disabled={code.length !== len} aria-label={t('code.enter')}>↵</button>
      </div>
    </div>
  );
}

interface Feed { cam: number; place: string; time: string; pose: string }

function Feeds({ feeds }: { feeds: Feed[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 w-full">
      {feeds.map((f) => (
        <figure key={f.cam} className="relative aspect-video bg-black border border-white/10 overflow-hidden">
          <svg viewBox="0 0 160 90" className="absolute inset-0 w-full h-full" aria-hidden>
            <rect width="160" height="90" fill="#0b0d10" />
            {f.pose === 'door' && <><rect x="60" y="14" width="34" height="64" fill="none" stroke="#3a4048" /><path d="M48 78 v-22 q4 -10 8 0 v22" fill="#1a1d22" stroke="#606872" /></>}
            {f.pose === 'desk' && <><rect x="20" y="52" width="90" height="8" fill="none" stroke="#3a4048" /><path d="M112 78 v-22 q4 -10 8 0 v22" fill="#1a1d22" stroke="#606872" /></>}
            {f.pose === 'screens' && <><rect x="40" y="12" width="30" height="20" fill="#11161c" stroke="#3a4048" /><rect x="74" y="12" width="30" height="20" fill="#11161c" stroke="#3a4048" /><path d="M66 78 v-22 q4 -10 8 0 v22" fill="#1a1d22" stroke="#606872" /></>}
            {f.pose === 'stairs' && <><path d="M20 80 h14 v-10 h14 v-10 h14 v-10 h14 v-10 h14" fill="none" stroke="#3a4048" /><path d="M58 60 v-22 q4 -10 8 0 v22" fill="#1a1d22" stroke="#606872" /></>}
            {Array.from({ length: 12 }, (_, i) => <line key={i} x1="0" x2="160" y1={i * 8} y2={i * 8} stroke="#fff" strokeOpacity=".03" />)}
          </svg>
          <figcaption className="absolute inset-x-0 top-0 flex justify-between px-2 py-1 font-mono text-[10px] text-bone/80">
            <span>CAM {f.cam} · {f.place}</span><span className="text-ember">● REC</span>
          </figcaption>
          <div className="absolute bottom-1 right-2 font-mono text-[11px] text-frost">14·10 {f.time}</div>
        </figure>
      ))}
    </div>
  );
}
