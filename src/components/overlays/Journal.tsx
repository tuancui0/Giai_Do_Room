import { useMemo, useState } from 'react';
import { t } from '../../game/i18n';
import { useGame } from '../../game/store';
import { CLUES, CLUE_ORDER } from '../../game/data/clues';
import { ROOMS } from '../../game/data/rooms';
import type { ClueKind } from '../../game/types';
import { Modal } from '../Modal';
import { DocBody, kindLabel } from '../DocViewer';

const TABS: ('all' | ClueKind)[] = ['all', 'document', 'observation', 'message', 'memory', 'letter'];

export function Journal({ onClose }: { onClose: () => void }) {
  const clues = useGame((g) => g.clues);
  const [tab, setTab] = useState<(typeof TABS)[number]>('all');
  const [open, setOpen] = useState<string | null>(clues[clues.length - 1] ?? null);

  const list = useMemo(() => {
    // Discovery order, newest first, so the latest clue is always on top.
    const known = [...clues].reverse().filter((id) => CLUES[id]);
    return tab === 'all' ? known : known.filter((id) => CLUES[id].kind === tab);
  }, [clues, tab]);

  return (
    <Modal title={t('journal.title')} kicker={t('journal.count', { a: clues.length, b: CLUE_ORDER.length })} onClose={onClose} wide z={55}>
      <div className="flex gap-1 flex-wrap mb-4" role="tablist">
        {TABS.map((id) => (
          <button key={id} role="tab" aria-selected={tab === id}
            className={`px-3 py-1.5 text-[10px] tracking-[.25em] uppercase border transition-colors ${tab === id ? 'border-white/40 text-frost' : 'border-white/5 text-dim hover:text-bone'}`}
            onClick={() => setTab(id)}>
            {t(`journal.${id}` as const)}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="serif italic text-lg text-dim">{t('journal.empty')}</p>
      ) : (
        <div className="grid sm:grid-cols-[minmax(0,15rem)_1fr] gap-4">
          <ul className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible sm:max-h-[56dvh] sm:overflow-y-auto pb-2 sm:pb-0">
            {list.map((id) => (
              <li key={id} className="shrink-0">
                <button onClick={() => setOpen(id)}
                  className={`w-full text-left px-3 py-2 border-l-2 transition-colors ${open === id ? 'border-ember bg-white/5 text-frost' : 'border-transparent text-bone/70 hover:text-bone'}`}>
                  <div className="text-[9px] tracking-[.25em] text-dim uppercase">{ROOMS[CLUES[id].room].index} · {kindLabel(CLUES[id].kind)}</div>
                  <div className="text-[12px] whitespace-nowrap sm:whitespace-normal">{CLUES[id].title}</div>
                </button>
              </li>
            ))}
          </ul>
          <div className="min-h-[12rem]">
            {open && clues.includes(open) ? (
              <>
                <h3 className="serif text-xl text-frost mb-3">{CLUES[open].title}</h3>
                <DocBody id={open} />
              </>
            ) : (
              <p className="text-dim text-sm">{t('journal.select')}</p>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
