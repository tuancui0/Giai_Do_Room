import { useGame } from '../../game/store';
import { t } from '../../game/i18n';
import { ROOMS, ROOM_ORDER } from '../../game/data/rooms';
import { PUZZLE_LIST } from '../../game/data/puzzles';
import { check } from '../../game/conditions';
import { Modal } from '../Modal';
import { useCondState } from '../Scene';

export function MapView({ onClose }: { onClose: () => void }) {
  const s = useCondState();
  const current = useGame((g) => g.room);
  const enter = useGame((g) => g.enterRoom);

  return (
    <Modal title={t('map.title')} kicker={t('map.kicker')} onClose={onClose}>
      <ol className="relative space-y-2">
        {ROOM_ORDER.map((id, i) => {
          const r = ROOMS[id];
          const open = check(r.unlock, s);
          const ps = PUZZLE_LIST.filter((p) => p.room === id);
          const done = ps.filter((p) => s.solved[p.id]).length;
          return (
            <li key={id} className="flex items-stretch gap-3">
              <div className="flex flex-col items-center w-4">
                <span className={`w-2.5 h-2.5 mt-4 rounded-full border ${id === current ? 'bg-ember border-ember' : open ? 'border-bone/70' : 'border-white/15'}`} />
                {i < ROOM_ORDER.length - 1 && <span className="flex-1 w-px bg-white/10" />}
              </div>
              <button
                disabled={!open || id === current}
                onClick={() => enter(id)}
                className="flex-1 text-left p-3 border border-white/10 enabled:hover:border-white/30 transition-colors disabled:cursor-default"
              >
                <div className="flex justify-between items-baseline gap-2">
                  <span className="label">{t('map.room', { n: r.index })}</span>
                  <span className="text-[10px] text-dim">{open ? t('map.solved', { a: done, b: ps.length }) : t('map.locked')}</span>
                </div>
                <div className={`serif text-xl ${open ? 'text-frost' : 'text-dim/50'}`}>{open ? r.title : '— — —'}</div>
                {id === current && <div className="text-[10px] tracking-[.2em] uppercase text-ember mt-1">{t('map.here')}</div>}
              </button>
            </li>
          );
        })}
      </ol>
    </Modal>
  );
}
