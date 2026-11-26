import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';
import { t } from '../../game/i18n';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { useGame } from '../../game/store';
import { PUZZLES } from '../../game/data/puzzles';
import type { PuzzleDef, PuzzleType } from '../../game/types';
import type { CheckResult } from '../../game/logic';
import { Modal } from '../Modal';
import { ClockPuzzle } from './ClockPuzzle';
import { OrderPuzzle } from './OrderPuzzle';
import { CodePuzzle } from './CodePuzzle';
import { CipherPuzzle } from './CipherPuzzle';
import { SelectPuzzle } from './SelectPuzzle';
import { TonesPuzzle } from './TonesPuzzle';
import { TextPuzzle } from './TextPuzzle';
import { SwitchesPuzzle } from './SwitchesPuzzle';
import { FusesPuzzle } from './FusesPuzzle';
import { LeversPuzzle } from './LeversPuzzle';

export interface PuzzleProps {
  def: PuzzleDef;
  submit: (answer: unknown) => CheckResult;
}

const COMPONENTS: Record<PuzzleType, ComponentType<PuzzleProps>> = {
  clock: ClockPuzzle, order: OrderPuzzle, memories: OrderPuzzle, code: CodePuzzle, cameras: CodePuzzle,
  cipher: CipherPuzzle, select: SelectPuzzle, tones: TonesPuzzle, text: TextPuzzle,
  switches: SwitchesPuzzle, fuses: FusesPuzzle, levers: LeversPuzzle,
};

/** Hints unlock only when the player is genuinely stuck: time spent or failed attempts. */
const HINT_GATES = [{ secs: 30, tries: 2 }, { secs: 75, tries: 4 }, { secs: 140, tries: 6 }];

export function PuzzleHost() {
  const id = useGame((g) => g.puzzle);
  if (!id) return null;
  return <PuzzleWindow key={id} id={id} />;
}

function PuzzleWindow({ id }: { id: string }) {
  const def = PUZZLES[id];
  const close = useGame((g) => g.openPuzzle);
  const submitToStore = useGame((g) => g.submitPuzzle);
  const takeHint = useGame((g) => g.takeHint);
  const pushOverlay = useGame((g) => g.pushOverlay);
  const hintLevel = useGame((g) => g.hints[id] ?? 0);
  const attempts = useGame((g) => g.attempts[id] ?? 0);
  const alreadySolved = useGame((g) => !!g.solved[id]);

  const [revealed, setRevealed] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [secs, setSecs] = useState(0);
  const sessionTries = useRef(0);
  const shake = useAnimationControls();

  useEffect(() => {
    const t = window.setInterval(() => setSecs((x) => x + 1), 1000);
    return () => window.clearInterval(t);
  }, []);

  const submit = useCallback((answer: unknown) => {
    const res = submitToStore(id, answer);
    if (res.ok) {
      setFeedback(null);
      window.setTimeout(() => setRevealed(true), 650);
    } else {
      sessionTries.current += 1;
      setFeedback(res.nudge ?? def.wrong[(sessionTries.current - 1) % def.wrong.length]);
      setShakeKey((k) => k + 1);
      // Shake without remounting, so the player's partial work (wheel, fuses, switches) survives.
      void shake.start({ x: [0, -6, 6, -6, 6, 0], transition: { duration: 0.4 } });
    }
    return res;
  }, [id, def, submitToStore, shake]);

  const Comp = COMPONENTS[def.type];
  const gate = HINT_GATES[hintLevel];
  const gateOpen = gate && (secs >= gate.secs || attempts >= gate.tries);
  const wait = gate ? Math.max(0, gate.secs - secs) : 0;

  if (alreadySolved && !revealed) {
    return (
      <Modal title={def.title} kicker={t('puzzle.solved', { kind: def.kind })} onClose={() => close(null)} z={50}>
        <p className="serif text-lg leading-relaxed whitespace-pre-line text-bone/90">{def.reveal}</p>
      </Modal>
    );
  }

  return (
    <Modal title={def.title} kicker={def.kind} onClose={() => close(null)} wide z={50}
      footer={!revealed && (
        <div className="flex flex-wrap items-center gap-2 justify-between">
          <div className="flex gap-2">
            <button className="btn btn-ghost !px-3" onClick={() => pushOverlay('journal')}>{t('hud.journal')}</button>
            <button className="btn btn-ghost !px-3" onClick={() => pushOverlay('board')}>{t('hud.board')}</button>
          </div>
          <button className="btn !px-3" disabled={!gateOpen} onClick={() => takeHint(id)}
            title={t('puzzle.hintTitle')}>
            {hintLevel >= 3 ? t('puzzle.noHints') : gateOpen ? t('puzzle.hint', { n: hintLevel + 1 }) : t('puzzle.hintWait', { n: hintLevel + 1, s: wait })}
          </button>
        </div>
      )}>
      <AnimatePresence mode="wait">
        {revealed ? (
          <motion.div key="reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
            <div className="label !text-ember mb-3">{t('puzzle.comesBack')}</div>
            <p className="serif text-[1.2rem] leading-relaxed whitespace-pre-line text-frost">{def.reveal}</p>
            <div className="mt-6 flex justify-end">
              <button className="btn" onClick={() => close(null)} autoFocus>{t('common.continue')}</button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="puzzle" exit={{ opacity: 0 }}>
            <p className="serif text-[1.1rem] leading-relaxed text-bone/90 mb-5">{def.prompt}</p>
            <motion.div animate={shake}>
              <Comp def={def} submit={submit} />
            </motion.div>
            <div className="min-h-[2.5rem] mt-4" aria-live="polite">
              <AnimatePresence mode="wait">
                {feedback && (
                  <motion.p key={feedback + shakeKey} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="serif italic text-[1.05rem] text-[#d9a9ad]">
                    {feedback}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            {hintLevel > 0 && (
              <ol className="mt-2 space-y-2 border-t border-white/5 pt-3">
                {def.hints.slice(0, hintLevel).map((h, i) => (
                  <li key={i} className="text-[12px] text-bone/80"><span className="text-dim mr-2">{t('puzzle.hintLabel', { n: i + 1 })}</span>{h}</li>
                ))}
              </ol>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
}
