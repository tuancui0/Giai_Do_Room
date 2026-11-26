import { useEffect, useRef, useState } from 'react';
import { t } from '../../game/i18n';
import type { PuzzleProps } from './PuzzleHost';
import { audio } from '../../game/audio';

/** Listen to the hummed melody, then play it back. Every note also lights its key. */
export function TonesPuzzle({ def, submit }: PuzzleProps) {
  const notes: number[] = def.config.notes;
  const seq: number[] = def.config.sequence;
  const [lit, setLit] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [input, setInput] = useState<number[]>([]);
  const timers = useRef<number[]>([]);

  const clear = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  useEffect(() => clear, []);

  const flash = (i: number, ms = 420) => {
    setLit(i);
    audio.tone(notes[i], ms / 1000 + 0.2);
    timers.current.push(window.setTimeout(() => setLit((l) => (l === i ? null : l)), ms));
  };

  const play = () => {
    audio.unlock();
    clear();
    setInput([]);
    setPlaying(true);
    seq.forEach((n, i) => timers.current.push(window.setTimeout(() => flash(n), 600 + i * 700)));
    timers.current.push(window.setTimeout(() => setPlaying(false), 600 + seq.length * 700));
  };

  const press = (i: number) => {
    if (playing) return;
    flash(i, 260);
    const next = [...input, i];
    if (next.length === seq.length) {
      const r = submit(next);
      setInput(r.ok ? next : []);
    } else setInput(next);
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <button className="btn btn-red" onClick={play} disabled={playing}>{playing ? t('tones.playing') : input.length || lit !== null ? t('tones.replay') : t('tones.play')}</button>
      <div className="flex gap-2 sm:gap-3" role="group" aria-label={t('tones.group')}>
        {notes.map((_, i) => (
          <button key={i} onClick={() => press(i)} disabled={playing}
            aria-label={t('tones.note', { n: i + 1 })}
            className="w-16 sm:w-20 border transition-[background-color,border-color] duration-150 flex items-end justify-center pb-2"
            style={{
              height: `${5 + i * 0.9}rem`,
              background: lit === i ? 'rgba(163,22,30,.55)' : 'rgba(18,20,23,.7)',
              borderColor: lit === i ? '#a3161e' : 'rgba(217,221,227,.15)',
            }}>
            <span className="text-[10px] text-dim">{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="flex gap-1.5" aria-label={`${input.length} of ${seq.length} notes`}>
        {seq.map((_, i) => <span key={i} className={`w-2 h-2 rounded-full ${i < input.length ? 'bg-frost' : 'bg-white/10'}`} />)}
      </div>
      <p className="text-[11px] text-dim text-center max-w-sm">{t('tones.help')}</p>
    </div>
  );
}
