import { useState } from 'react';
import { t, foldAccents } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';
import { caesar } from '../../game/data/puzzles';
import { audio } from '../../game/audio';

/** Caesar decoding wheel + five-letter combination lock. */
export function CipherPuzzle({ def, submit }: PuzzleProps) {
  const [shift, setShift] = useState(0);
  const [word, setWord] = useState('');
  const n: number = def.config.letters;
  const decoded = caesar(def.config.text, -shift);

  const step = (d: number) => { setShift((s) => (s + d + 26) % 26); audio.sfx('click'); };

  return (
    <div className="space-y-5">
      <div className="paper px-4 py-4">
        <p className="serif italic text-[1.05rem] mb-2">{def.config.instruction}</p>
        <p className="font-mono text-[13px] tracking-[.12em] leading-7 break-words text-[#3a332a]">{def.config.text}</p>
      </div>

      <div className="border border-white/10 p-4">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="label">{t('cipher.wheel')}</span>
          <div className="flex items-center gap-2">
            <button className="btn !px-3 !py-1" onClick={() => step(-1)} aria-label={t('cipher.dec')}>−</button>
            <span className="font-mono text-xl w-8 text-center text-frost">{shift}</span>
            <button className="btn !px-3 !py-1" onClick={() => step(1)} aria-label={t('cipher.inc')}>+</button>
          </div>
        </div>
        <div className="font-mono text-[11px] text-dim tracking-[.3em] mb-2 overflow-hidden whitespace-nowrap">
          {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((c) => `${c}→${caesar(c, -shift)}`).slice(0, 6).join('  ')} …
        </div>
        <p className="font-mono text-[13px] tracking-[.12em] leading-7 break-words text-bone/80">{decoded}</p>
      </div>

      <form className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
        onSubmit={(e) => { e.preventDefault(); if (word.length === n) { const r = submit(word); if (!r.ok) setWord(''); } }}>
        <span className="label">{t('cipher.dials')}</span>
        <input className="input flex-1 text-center text-xl" value={word} maxLength={n} autoComplete="off" spellCheck={false}
          onChange={(e) => setWord(foldAccents(e.target.value).toUpperCase().replace(/[^A-Z]/g, ''))} placeholder={'_'.repeat(n)} aria-label={t('cipher.letters', { n })} />
        <button className="btn btn-red" disabled={word.length !== n}>{t('cipher.turn')}</button>
      </form>
    </div>
  );
}
