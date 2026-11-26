import { useState } from 'react';
import { t } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';
import { CLUES } from '../../game/data/clues';
import { audio } from '../../game/audio';

/** Breaker logic: satisfy all six engraved rules at once. */
export function SwitchesPuzzle({ def, submit }: PuzzleProps) {
  const [on, setOn] = useState<boolean[]>(Array(def.config.count).fill(false));
  const toggle = (i: number) => { audio.sfx('thud'); setOn((s) => s.map((v, j) => (j === i ? !v : v))); };
  const rules = CLUES['c-rules'].text.split(/(?=\d\. )/).slice(1);

  return (
    <div className="grid md:grid-cols-[1fr_auto] gap-6 items-start">
      <ol className="border border-[#6d5a3a]/50 bg-[#1b1710] p-4 space-y-1.5 font-mono text-[11px] tracking-[.12em] text-[#cdb68b]">
        {rules.map((r) => <li key={r}>{r.trim()}</li>)}
      </ol>
      <div>
        <div className="flex gap-2 justify-center bg-black/50 border border-white/10 p-4">
          {on.map((v, i) => (
            <button key={i} onClick={() => toggle(i)} role="switch" aria-checked={v} aria-label={t('switches.breaker', { n: i + 1 })}
              className="flex flex-col items-center gap-2 group">
              <span className="relative w-9 h-20 border border-white/20 bg-ink">
                <span className={`absolute left-1 right-1 h-8 transition-all duration-200 ${v ? 'top-1 bg-frost' : 'top-[2.6rem] bg-smoke group-hover:bg-dim'}`} />
              </span>
              <span className="font-mono text-[12px] text-bone/80">{i + 1}</span>
            </button>
          ))}
        </div>
        <button className="btn btn-red w-full mt-3" onClick={() => submit(on)}>{t('switches.submit')}</button>
      </div>
    </div>
  );
}
