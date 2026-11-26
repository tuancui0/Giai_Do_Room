import { useGame, type Overlay } from '../game/store';
import { t } from '../game/i18n';
import { ROOMS } from '../game/data/rooms';

const BUTTONS: { id: Exclude<Overlay, null>; label: () => string; key: string }[] = [
  { id: 'inventory', label: () => t('hud.items'), key: 'I' },
  { id: 'journal', label: () => t('hud.journal'), key: 'J' },
  { id: 'board', label: () => t('hud.board'), key: 'B' },
  { id: 'map', label: () => t('hud.map'), key: 'M' },
];

export function Hud() {
  const room = useGame((g) => g.room);
  const setOverlay = useGame((g) => g.setOverlay);
  const items = useGame((g) => g.items.length);
  const clues = useGame((g) => g.clues.length);
  const r = ROOMS[room];
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 px-4 sm:px-6 py-3 shrink-0">
      <div className="min-w-0 flex items-baseline gap-3 sm:block">
        <div className="label whitespace-nowrap">{t('hud.room', { n: r.index })}</div>
        <div className="serif text-lg sm:text-xl text-frost sm:truncate">{r.title}</div>
      </div>
      <nav className="flex items-center gap-1 -ml-2 sm:ml-0">
        {BUTTONS.map((b) => (
          <button key={b.id} className="btn btn-ghost !px-2 sm:!px-3 !py-2 !text-[10px] relative" onClick={() => setOverlay(b.id)} title={`${b.label()} (${b.key})`}>
            {b.label()}
            {b.id === 'inventory' && items > 0 && <span className="text-dim ml-1">{items}</span>}
            {b.id === 'journal' && clues > 0 && <span className="text-dim ml-1">{clues}</span>}
          </button>
        ))}
        <button className="btn btn-ghost !px-2 !py-2 !text-[10px]" onClick={() => setOverlay('pause')} aria-label={t('hud.pause')} title={t('hud.pause')}>❚❚</button>
      </nav>
    </header>
  );
}
