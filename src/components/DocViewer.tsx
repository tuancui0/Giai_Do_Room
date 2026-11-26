import { useGame } from '../game/store';
import { t } from '../game/i18n';
import { CLUES } from '../game/data/clues';
import { PUZZLES } from '../game/data/puzzles';
import type { ClueKind } from '../game/types';
import { Modal } from './Modal';

export const kindLabel = (k: ClueKind) => t(`kind.${k}` as const);

export function DocBody({ id }: { id: string }) {
  const c = CLUES[id];
  const paper = c.kind === 'document' || c.kind === 'letter';
  return (
    <div className={paper ? 'paper px-5 py-6 shadow-inner' : 'px-1'}>
      <p className={`serif text-[1.18rem] leading-relaxed whitespace-pre-line ${paper ? '' : 'text-bone/90'} ${c.kind === 'memory' ? 'italic' : ''}`}>
        {c.text}
      </p>
      {id === 'c-cipher' && (
        <p className="mt-4 font-mono text-[13px] tracking-[.15em] leading-7 break-words text-[#3a332a]">{PUZZLES.p4.config.text}</p>
      )}
    </div>
  );
}

export function DocViewer() {
  const id = useGame((g) => g.doc);
  const close = useGame((g) => g.showDoc);
  if (!id) return null;
  const c = CLUES[id];
  return (
    <Modal title={c.title} kicker={t('doc.recorded', { kind: kindLabel(c.kind) })} onClose={() => close(null)} z={60}>
      <DocBody id={id} />
    </Modal>
  );
}
