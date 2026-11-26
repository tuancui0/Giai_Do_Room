import { useState } from 'react';
import { t } from '../../game/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '../../game/store';
import { CLUES } from '../../game/data/clues';
import { THREADS, THREADS_FOR_RELEASE } from '../../game/data/story';
import { Modal } from '../Modal';
import { kindLabel } from '../DocViewer';

/**
 * Evidence Board: pin two pieces of evidence together. Real connections become
 * threads with an insight; false ones are rejected without giving anything away.
 */
export function Board({ onClose }: { onClose: () => void }) {
  const clues = useGame((g) => g.clues);
  const threads = useGame((g) => g.threads);
  const link = useGame((g) => g.linkThread);
  const [sel, setSel] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ text: string; good: boolean } | null>(null);

  const cards = clues.filter((id) => CLUES[id] && CLUES[id].kind !== 'memory' && CLUES[id].kind !== 'letter');
  const found = THREADS.filter((t) => threads.includes([t.a, t.b].sort().join('|')));
  const linkedIds = new Set(found.flatMap((t) => [t.a, t.b]));

  const pick = (id: string) => {
    setFeedback(null);
    setSel((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= 2 ? [id] : [...cur, id]));
  };

  const connect = () => {
    const [a, b] = sel;
    const r = link(a, b);
    if (r === 'new') {
      const t = THREADS.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a))!;
      setFeedback({ text: `${t.title}: ${t.insight}`, good: true });
    } else if (r === 'known') setFeedback({ text: t('board.known'), good: true });
    else setFeedback({ text: t('board.none'), good: false });
    setSel([]);
  };

  return (
    <Modal title={t('board.title')} kicker={t('board.count', { a: found.length, b: THREADS.length })} onClose={onClose} wide z={55}
      footer={
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-[11px] text-dim">
            {t('board.help')}{' '}
            {found.length < THREADS_FOR_RELEASE ? t('board.few') : t('board.enough')}
          </span>
          <button className="btn btn-red" disabled={sel.length !== 2} onClick={connect}>{t('board.tie')}</button>
        </div>
      }>
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.p key={feedback.text} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className={`serif text-lg mb-4 ${feedback.good ? 'text-frost' : 'italic text-dim'}`}>
            {feedback.text}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="grid lg:grid-cols-[1fr_18rem] gap-5">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {cards.map((id) => {
            const on = sel.includes(id);
            return (
              <li key={id}>
                <button onClick={() => pick(id)} aria-pressed={on}
                  className={`relative w-full text-left p-3 border transition-colors h-full ${on ? 'border-ember bg-blood/10' : 'border-white/10 hover:border-white/30'}`}>
                  {linkedIds.has(id) && <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-ember" title={t('board.partOf')} />}
                  <div className="text-[9px] tracking-[.25em] uppercase text-dim">{kindLabel(CLUES[id].kind)}</div>
                  <div className="text-[12px] text-frost mb-1">{CLUES[id].title}</div>
                  <div className="text-[11px] text-bone/60 line-clamp-2">{CLUES[id].text}</div>
                </button>
              </li>
            );
          })}
        </ul>
        <aside>
          <div className="label mb-2">{t('board.threads')}</div>
          {found.length === 0 ? (
            <p className="serif italic text-dim">{t('board.noThreads')}</p>
          ) : (
            <ol className="space-y-3">
              {found.map((t) => (
                <li key={t.title} className="border-l border-ember/70 pl-3">
                  <div className="text-[11px] tracking-[.2em] uppercase text-frost">{t.title}</div>
                  <div className="text-[10px] text-dim mb-1">{CLUES[t.a].title} ⟷ {CLUES[t.b].title}</div>
                  <p className="serif text-[1.02rem] leading-snug text-bone/90">{t.insight}</p>
                </li>
              ))}
            </ol>
          )}
        </aside>
      </div>
    </Modal>
  );
}
