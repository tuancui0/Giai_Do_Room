import { useMemo, useState } from 'react';
import { t, LANGS, type Lang } from '../game/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame, readSaveMeta } from '../game/store';
import { ROOMS } from '../game/data/rooms';
import { audio } from '../game/audio';
import { SettingsPanel, Credits } from './overlays/System';
import { Modal } from './Modal';

export function MainMenu() {
  const newGame = useGame((g) => g.newGame);
  const cont = useGame((g) => g.continueGame);
  const reduce = useGame((g) => g.settings.reduceEffects);
  const hasSave = useGame((g) => g.hasSave);
  const lang = useGame((g) => g.settings.lang);
  const update = useGame((g) => g.updateSettings);
  const setLang = (l: Lang) => update({ lang: l });
  const [panel, setPanel] = useState<null | 'settings' | 'credits' | 'confirm'>(null);
  const meta = useMemo(() => (hasSave ? readSaveMeta() : null), [hasSave]);

  const start = () => { audio.unlock(); if (meta) setPanel('confirm'); else newGame(); };

  return (
    <div className={`relative h-full overflow-hidden ${reduce ? 'reduce' : ''}`}>
      {/* A single bare bulb, swaying slightly */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 70% 20%, rgba(220,228,240,.07), transparent 55%)' }} />
      <motion.div aria-hidden className="absolute right-[18%] top-0 w-px h-[22vh] bg-white/15 origin-top"
        animate={reduce ? undefined : { rotate: [-1.5, 1.5, -1.5] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
        <span className="absolute -bottom-2 -left-[5px] w-[11px] h-[14px] rounded-full bg-frost/70 shadow-[0_0_40px_10px_rgba(238,242,247,.12)]" />
      </motion.div>
      <div className="grain" />
      {!reduce && <div className="flicker" />}
      <div className="vignette" />

      <div className="relative h-full flex flex-col justify-center px-8 sm:px-20 max-w-3xl">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2.4 }}>
          <div className="label mb-4">{t('menu.tagline')}</div>
          <h1 className="serif text-6xl sm:text-8xl leading-[0.9] text-frost font-normal tracking-tight">
            The Silent<br />R<span className="text-ember">o</span>om
          </h1>
          <p className="serif italic text-xl text-dim mt-6 max-w-md">{t('menu.quote')}</p>
        </motion.div>

        <motion.nav className="mt-12 w-64" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1 }}>
          <button className="menu-link" disabled={!meta} onClick={() => { audio.unlock(); cont(); }}>
            {t('menu.continue')}
            {meta && <span className="block text-[10px] tracking-[.15em] normal-case text-dim/70 mt-0.5">{t('menu.saveMeta', { room: ROOMS[meta.room].index, n: meta.solved })}</span>}
          </button>
          <button className="menu-link" onClick={start}>{t('menu.new')}</button>
          <button className="menu-link" onClick={() => { audio.unlock(); setPanel('settings'); }}>{t('menu.settings')}</button>
          <button className="menu-link" onClick={() => setPanel('credits')}>{t('menu.credits')}</button>
        </motion.nav>
      </div>

      <div className="absolute top-4 right-5 flex gap-1" role="radiogroup" aria-label={t('settings.language')}>
        {LANGS.map((l) => (
          <button key={l.id} role="radio" aria-checked={lang === l.id} onClick={() => setLang(l.id)}
            className={`px-2 py-1 text-[10px] tracking-[.25em] uppercase transition-colors ${lang === l.id ? 'text-frost border-b border-ember' : 'text-dim hover:text-bone'}`}>
            {l.id}
          </button>
        ))}
      </div>

      <div className="absolute bottom-4 right-6 text-[10px] tracking-[.2em] text-dim/60">{t('menu.footer')}</div>

      <AnimatePresence>
        {panel === 'settings' && <SettingsPanel key="s" onClose={() => setPanel(null)} />}
        {panel === 'credits' && <Credits key="c" onClose={() => setPanel(null)} />}
        {panel === 'confirm' && (
          <Modal key="n" title={t('menu.confirmTitle')} kicker={t('menu.confirmKicker')} onClose={() => setPanel(null)} z={65}>
            <p className="serif text-lg text-bone/90">{t('menu.confirmBody')}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button className="btn" onClick={() => setPanel(null)}>{t('menu.keep')}</button>
              <button className="btn btn-red" onClick={() => { setPanel(null); newGame(); }}>{t('menu.forget')}</button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}
