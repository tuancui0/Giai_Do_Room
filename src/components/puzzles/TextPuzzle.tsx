import { useState } from 'react';
import { t } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';

/** Terminal prompt. */
export function TextPuzzle({ def, submit }: PuzzleProps) {
  const [v, setV] = useState('');
  return (
    <form className="bg-black border border-white/10 p-4 font-mono"
      onSubmit={(e) => { e.preventDefault(); if (v.trim()) { const r = submit(v); if (!r.ok) setV(''); } }}>
      <div className="text-[12px] text-bone/70 mb-1">WARD/HOME-SEC v2.1 — CAM ARCHIVE 14·10</div>
      <div className="text-[12px] text-bone/70 mb-3">&gt; {def.prompt}</div>
      <label className="flex items-center gap-2">
        <span className="text-ember">&gt;</span>
        <input className="flex-1 bg-transparent outline-none text-frost tracking-[.2em] uppercase" autoFocus value={v}
          maxLength={def.config.maxLength} placeholder={def.config.placeholder} spellCheck={false} autoComplete="off"
          onChange={(e) => setV(e.target.value)} aria-label={t('text.answer')} />
        <button className="btn !py-1 !px-3" disabled={!v.trim()}>{t('text.enter')}</button>
      </label>
    </form>
  );
}
