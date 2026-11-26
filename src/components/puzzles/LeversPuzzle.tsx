import { useState } from 'react';
import { t } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';
import { audio } from '../../game/audio';

/** Pull four levers in sequence. A wrong sequence snaps them all back. */
export function LeversPuzzle({ def, submit }: PuzzleProps) {
  const symbols: string[] = def.config.symbols;
  const [pulled, setPulled] = useState<string[]>([]);

  const pull = (s: string) => {
    if (pulled.includes(s)) return;
    audio.sfx('thud');
    const next = [...pulled, s];
    setPulled(next);
    if (next.length === symbols.length) {
      window.setTimeout(() => {
        const r = submit(next);
        if (!r.ok) setPulled([]);
      }, 350);
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex gap-4 sm:gap-8 p-5 border border-white/10 bg-black/40">
        {symbols.map((s) => {
          const down = pulled.includes(s);
          return (
            <button key={s} onClick={() => pull(s)} disabled={down} aria-label={t('levers.lever', { s })} aria-pressed={down}
              className="flex flex-col items-center gap-3 group">
              <span className="text-2xl text-frost">{s}</span>
              <span className="relative w-6 h-28 border border-white/15 bg-ink">
                <span className={`absolute left-1/2 -translate-x-1/2 w-1 bg-bone transition-all duration-300 ${down ? 'top-1/2 h-[45%]' : 'top-[5%] h-[45%]'}`} />
                <span className={`absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border transition-all duration-300 ${down ? 'bottom-[2%] bg-blood border-ember' : 'top-[2%] bg-smoke border-white/30 group-hover:bg-dim'}`} />
              </span>
              <span className="font-mono text-[11px] text-dim">{down ? pulled.indexOf(s) + 1 : '—'}</span>
            </button>
          );
        })}
      </div>
      <button className="btn" onClick={() => setPulled([])} disabled={!pulled.length}>{t('levers.reset')}</button>
    </div>
  );
}
