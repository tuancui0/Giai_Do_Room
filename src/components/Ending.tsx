import { useEffect, useState } from 'react';
import { t } from '../game/i18n';
import { motion } from 'framer-motion';
import { useGame } from '../game/store';
import { ENDINGS } from '../game/data/story';

export function Ending() {
  const id = useGame((g) => g.ending);
  const endings = useGame((g) => g.endings);
  const newGame = useGame((g) => g.newGame);
  const toMenu = useGame((g) => g.quitToMenu);
  const [shown, setShown] = useState(1);
  const e = id ? ENDINGS[id] : null;

  useEffect(() => {
    if (!e || shown >= e.body.length) return;
    const t = window.setTimeout(() => setShown((n) => n + 1), 3200);
    return () => window.clearTimeout(t);
  }, [shown, e]);

  if (!e) return null;
  const dark = e.id === 'denial';
  const done = shown >= e.body.length;

  return (
    <div className="relative h-full overflow-y-auto" onClick={() => setShown(e.body.length)}>
      <motion.div className="absolute inset-0 pointer-events-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 6 }}
        style={{ background: dark ? 'radial-gradient(ellipse at 50% 40%, rgba(122,16,22,.18), transparent 60%)' : 'radial-gradient(ellipse at 50% 100%, rgba(238,226,205,.10), transparent 65%)' }} />
      <div className="relative max-w-2xl mx-auto px-6 py-20 min-h-full flex flex-col justify-center">
        <div className={`label mb-3 ${dark ? '!text-ember' : ''}`}>{e.tag}</div>
        <h1 className="serif text-5xl sm:text-6xl text-frost mb-10">{e.title}</h1>
        <div className="space-y-5">
          {e.body.slice(0, shown).map((p, i) => (
            <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6 }}
              className="serif text-xl leading-relaxed text-bone/90">{p}</motion.p>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: done ? 1 : 0 }} transition={{ duration: 1.5 }}
          className={`mt-12 flex flex-wrap items-center gap-3 ${done ? '' : 'pointer-events-none'}`}>
          <button className="btn" onClick={toMenu}>{t('ending.menu')}</button>
          <button className="btn btn-red" onClick={newGame}>{t('ending.again')}</button>
          <span className="text-[11px] text-dim ml-auto">{t('ending.found', { n: endings.length })}</span>
        </motion.div>
        {!done && <div className="mt-10 text-[10px] tracking-[.2em] text-dim/60">{t('ending.click')}</div>}
      </div>
    </div>
  );
}
