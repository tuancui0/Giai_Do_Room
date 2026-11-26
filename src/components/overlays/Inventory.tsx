import { useState } from 'react';
import { t } from '../../game/i18n';
import { useGame } from '../../game/store';
import { ITEMS } from '../../game/data/items';
import { Modal } from '../Modal';

export function Inventory({ onClose }: { onClose: () => void }) {
  const items = useGame((g) => g.items);
  const combine = useGame((g) => g.combine);
  const [sel, setSel] = useState<string[]>([]);
  const focus = sel[sel.length - 1];

  const toggle = (id: string) =>
    setSel((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur.slice(-1), id]));

  return (
    <Modal title={t('inv.title')} kicker={t('inv.kicker')} onClose={onClose}
      footer={
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] text-dim">{t('inv.help')}</span>
          <button className="btn" disabled={sel.length !== 2} onClick={() => { if (combine(sel[0], sel[1])) setSel([]); }}>{t('inv.combine')}</button>
        </div>
      }>
      {items.length === 0 ? (
        <p className="serif italic text-lg text-dim">{t('inv.empty')}</p>
      ) : (
        <>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {items.map((id) => (
              <li key={id}>
                <button
                  onClick={() => toggle(id)}
                  className={`w-full h-full text-left p-3 border transition-colors ${sel.includes(id) ? 'border-ember/80 bg-blood/10' : 'border-white/10 hover:border-white/30'}`}
                  aria-pressed={sel.includes(id)}
                >
                  <div className="text-[12px] text-frost">{ITEMS[id].name}</div>
                </button>
              </li>
            ))}
          </ul>
          {focus && (
            <p className="serif text-lg leading-relaxed mt-5 text-bone/90">{ITEMS[focus].text}</p>
          )}
        </>
      )}
    </Modal>
  );
}
