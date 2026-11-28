import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { t } from '../../game/i18n';
import { useGame } from '../../game/store';
import { PUZZLES } from '../../game/data/puzzles';
import type { PuzzleDef, PuzzleType } from '../../game/types';
import type { CheckResult } from '../../game/logic';
import { Modal } from '../Modal';
import { TimingPuzzle, SlidingPuzzle, RingsPuzzle, PerspectivePuzzle } from './SpatialPuzzles';
import { JigsawPuzzle, ShadowPuzzle, MirrorsPuzzle, LightsPuzzle } from './ViewPuzzles';
import { StealthPuzzle, PipesPuzzle, PushPuzzle, IcePuzzle, GravityPuzzle } from './ActionPuzzles';

export interface PuzzleProps {
  def: PuzzleDef;
  /** Submit the puzzle state. A failing submission counts as an attempt (for hints) and shows feedback. */
  submit: (answer: unknown) => CheckResult;
}

const COMPONENTS: Record<PuzzleType, ComponentType<PuzzleProps>> = {
  timing: TimingPuzzle, sliding: SlidingPuzzle, rings: RingsPuzzle, perspective: PerspectivePuzzle,
  jigsaw: JigsawPuzzle, shadow: ShadowPuzzle, mirrors: MirrorsPuzzle, lights: LightsPuzzle,
  stealth: StealthPuzzle, pipes: PipesPuzzle, push: PushPuzzle, ice: IcePuzzle, gravity: GravityPuzzle,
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
  const [fbKey, setFbKey] = useState(0);
  const [secs, setSecs] = useState(0);
  const tries = useRef(0);
  const shake = useAnimationControls();

  useEffect(() => {
    const timer = window.setInterval(() => setSecs((x) => x + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const submit = useCallback((answer: unknown) => {
    const res = submitToStore(id, answer);
    if (res.ok) {
      setFeedback(null);
      window.setTimeout(() => setRevealed(true), 500);
    } else {
      tries.current += 1;
      if (def.wrong.length) setFeedback(def.wrong[(tries.current - 1) % def.wrong.length]);
      setFbKey((k) => k + 1);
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
          <button className="btn btn-ghost !px-3" onClick={() => pushOverlay('journal')}>{t('hud.journal')}</button>
          <button className="btn !px-3" disabled={!gateOpen} onClick={() => takeHint(id)} title={t('puzzle.hintTitle')}>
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
            {/* Goal + controls, always visible: nobody should have to guess how a puzzle works. */}
            <div className="grid sm:grid-cols-2 gap-2 mb-4">
              <div className="border-l-2 border-ember pl-3">
                <div className="label !text-[9px]">{t('puzzle.goal')}</div>
                <p className="text-[13px] text-frost leading-snug">{def.prompt}</p>
              </div>
              <div className="border-l-2 border-white/20 pl-3">
                <div className="label !text-[9px]">{t('puzzle.controls')}</div>
                <p className="text-[12px] text-bone/80 leading-snug">{def.controls}</p>
              </div>
            </div>
            <motion.div animate={shake}>
              <Comp def={def} submit={submit} />
            </motion.div>
            <div className="min-h-[2rem] mt-3" aria-live="polite">
              <AnimatePresence mode="wait">
                {feedback && (
                  <motion.p key={fbKey} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="serif italic text-[1.05rem] text-[#d9a9ad]">
                    {feedback}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            {hintLevel > 0 && (
              <ol className="mt-1 space-y-2 border-t border-white/5 pt-3">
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
