import { useState } from 'react';
import { t } from '../game/i18n';
import { motion } from 'framer-motion';
import { useGame, canRelease } from '../game/store';
import { LETTER_IDS } from '../game/data/clues';
import { THREADS_FOR_RELEASE } from '../game/data/story';
import { Modal } from './Modal';

export function Decision() {
  const open = useGame((g) => g.decision);
  const setOpen = useGame((g) => g.setDecision);
  const finish = useGame((g) => g.finish);
  const clues = useGame((g) => g.clues);
  const threads = useGame((g) => g.threads);
  const [confirm, setConfirm] = useState<null | 'denial' | 'acceptance' | 'release'>(null);
  if (!open) return null;

  const letters = LETTER_IDS.filter((l) => clues.includes(l)).length;
  const release = canRelease({ clues, threads });

  const options = [
    { id: 'denial' as const, label: t('decision.denial'), sub: t('decision.denialSub'), enabled: true },
    { id: 'acceptance' as const, label: t('decision.accept'), sub: t('decision.acceptSub'), enabled: true },
    {
      id: 'release' as const, label: t('decision.release'),
      sub: release
        ? t('decision.releaseSub')
        : t('decision.releaseLocked', { l: letters, t: Math.min(threads.length, THREADS_FOR_RELEASE), need: THREADS_FOR_RELEASE }),
      enabled: release,
    },
  ];

  return (
    <Modal title={t('decision.title')} kicker={t('decision.kicker')} onClose={() => { setConfirm(null); setOpen(false); }} z={45}>
      <p className="serif text-lg leading-relaxed text-bone/90 mb-5">
        {t('decision.body')}
      </p>
      <div className="space-y-2">
        {options.map((o) => (
          <motion.button key={o.id} disabled={!o.enabled} onClick={() => setConfirm(o.id)} whileHover={o.enabled ? { x: 4 } : undefined}
            className={`w-full text-left p-4 border transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${confirm === o.id ? 'border-ember bg-blood/15' : 'border-white/10 enabled:hover:border-white/30'}`}>
            <div className="serif text-xl text-frost">{o.label}</div>
            <div className="text-[11px] text-dim mt-1">{o.sub}</div>
          </motion.button>
        ))}
      </div>
      {!release && (
        <p className="mt-4 text-[11px] text-dim">{t('decision.wait')}</p>
      )}
      {confirm && (
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/5 pt-4">
          <span className="text-[12px] text-bone/80">{t('decision.noReturn')}</span>
          <button className="btn btn-red" onClick={() => finish(confirm)}>{t('decision.choose')}</button>
        </div>
      )}
    </Modal>
  );
}
