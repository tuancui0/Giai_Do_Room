import { useEffect, useState } from 'react';
import { t } from '../game/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '../game/store';
import { INTRO_LINES } from '../game/data/story';
import { audio } from '../game/audio';
import { ROOMS } from '../game/data/rooms';

export function Intro() {
  const begin = useGame((g) => g.beginPlay);
  const [i, setI] = useState(0);
  const last = i >= INTRO_LINES.length - 1;
  const voice = INTRO_LINES[i].startsWith('“');

  useEffect(() => { audio.setAmbience({ ...ROOMS.r1.ambience, footsteps: false }); }, []);

  useEffect(() => {
    const t = window.setTimeout(() => (last ? undefined : setI((x) => x + 1)), 3600 + INTRO_LINES[i].length * 25);
    if (voice) audio.sfx('whisper');
    return () => window.clearTimeout(t);
  }, [i, last, voice]);

  const next = () => { audio.unlock(); if (last) begin(); else setI((x) => x + 1); };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') begin();
      else if (e.key === ' ' || e.key === 'Enter') next();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  return (
    <div className="relative h-full flex items-center justify-center px-8 cursor-pointer" onClick={next}>
      <div className="grain" />
      <div className="vignette" />
      <AnimatePresence mode="wait">
        <motion.p key={i}
          initial={{ opacity: 0, filter: 'blur(0px)', y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          transition={{ duration: 1.4 }}
          className={`serif max-w-2xl text-center leading-snug ${voice ? 'italic text-3xl sm:text-4xl text-[#e3b9bc]' : 'text-2xl sm:text-3xl text-bone'}`}>
          {INTRO_LINES[i]}
        </motion.p>
      </AnimatePresence>
      <div className="absolute bottom-6 inset-x-0 flex justify-between items-center px-6">
        <div className="flex gap-1.5">
          {INTRO_LINES.map((_, k) => <span key={k} className={`w-1 h-1 rounded-full ${k <= i ? 'bg-bone' : 'bg-white/15'}`} />)}
        </div>
        <div className="flex gap-2">
          {last && <button className="btn btn-red" onClick={(e) => { e.stopPropagation(); audio.unlock(); begin(); }}>{t('intro.open')}</button>}
          {!last && <button className="btn btn-ghost" onClick={(e) => { e.stopPropagation(); audio.unlock(); begin(); }}>{t('intro.skip')}</button>}
        </div>
      </div>
    </div>
  );
}
