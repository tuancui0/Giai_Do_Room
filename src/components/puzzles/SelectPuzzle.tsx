import { useState } from 'react';
import { t } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';
import { useGame } from '../../game/store';
import { CLUES } from '../../game/data/clues';
import { audio } from '../../game/audio';

interface Opt { id: string; clue: string; text: string }

/** Pick the statements that contradict each other. Only evidence you have found appears. */
export function SelectPuzzle({ def, submit }: PuzzleProps) {
  const clues = useGame((g) => g.clues);
  const [sel, setSel] = useState<string[]>([]);
  const pick: number = def.config.pick;
  const opts = (def.config.options as Opt[]).filter((o) => clues.includes(o.clue));
  const missing = (def.config.options as Opt[]).length - opts.length;

  const toggle = (id: string) => {
    audio.sfx('page');
    setSel((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= pick ? [...cur.slice(1), id] : [...cur, id]));
  };

  return (
    <div>
      <ul className="grid sm:grid-cols-2 gap-2">
        {opts.map((o) => (
          <li key={o.id}>
            <button onClick={() => toggle(o.id)} aria-pressed={sel.includes(o.id)}
              className={`w-full h-full text-left p-3 border transition-colors ${sel.includes(o.id) ? 'border-ember bg-blood/15' : 'border-white/10 hover:border-white/30'}`}>
              <div className="text-[9px] uppercase tracking-[.25em] text-dim mb-1">{CLUES[o.clue].title}</div>
              <div className="serif text-[1.05rem] text-bone/90 leading-snug">{o.text}</div>
            </button>
          </li>
        ))}
      </ul>
      {missing > 0 && (
        <p className="mt-3 text-[11px] text-dim">{t('select.more', { n: missing })}</p>
      )}
      <div className="mt-4 flex justify-end">
        <button className="btn btn-red" disabled={sel.length !== pick} onClick={() => { const r = submit(sel); if (!r.ok) setSel([]); }}>
          {t('select.submit')}
        </button>
      </div>
    </div>
  );
}
