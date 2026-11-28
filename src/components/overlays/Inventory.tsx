import { useState } from 'react';
import { t } from '../../game/i18n';
import { useGame } from '../../game/store';
import { ITEMS } from '../../game/data/items';
import { Modal } from '../Modal';

export function Inventory({ onClose }: { onClose: () => void }) {
  const items = useGame((g) => g.items);
  const [focus, setFocus] = useState<string | null>(items[0] ?? null);

  return (
    <Modal title={t('inv.title')} kicker={t('inv.kicker')} onClose={onClose}
      footer={<span className="text-[11px] text-dim">{t('inv.help')}</span>}>
      {items.length === 0 ? (
        <p className="serif italic text-lg text-dim">{t('inv.empty')}</p>
      ) : (
        <>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {items.map((id) => (
              <li key={id}>
                <button onClick={() => setFocus(id)} aria-pressed={focus === id}
                  className={`w-full h-full text-left p-3 border transition-colors ${focus === id ? 'border-ember/80 bg-blood/10' : 'border-white/10 hover:border-white/30'}`}>
                  <div className="text-[12px] text-frost">{ITEMS[id].name}</div>
                </button>
              </li>
            ))}
          </ul>
          {focus && ITEMS[focus] && <p className="serif text-lg leading-relaxed mt-5 text-bone/90">{ITEMS[focus].text}</p>}
        </>
      )}
    </Modal>
  );
}
