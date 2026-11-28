import { useMemo } from 'react';
import { useGame, type Overlay } from '../game/store';
import { t } from '../game/i18n';
import { ROOMS } from '../game/data/rooms';
import { check } from '../game/conditions';
import { hotspotCalls, useCondState } from './Scene';

const BUTTONS: { id: Exclude<Overlay, null>; label: () => string; key: string }[] = [
  { id: 'inventory', label: () => t('hud.items'), key: 'I' },
  { id: 'journal', label: () => t('hud.journal'), key: 'J' },
  { id: 'map', label: () => t('hud.map'), key: 'M' },
];

/** Always say what to do next, so the player never has to guess. */
function useObjective(): { name: string | null; id: string | null } {
  const room = useGame((g) => g.room);
  const s = useCondState();
  return useMemo(() => {
    const visible = ROOMS[room].hotspots.filter((h) => check(h.when, s));
    const calling = visible.find((h) => hotspotCalls(h, s));
    if (calling) return { name: calling.name, id: calling.id };
    // Nothing to solve here: point at an open way to a room not yet explored.
    const onward = visible.find((h) => {
      const st = h.states.find((x) => check(x.when, s));
      return st?.actions?.some((a) => a.type === 'goto' && !s.visits[a.room]);
    });
    return onward ? { name: onward.name, id: onward.id } : { name: null, id: null };
  }, [room, s]);
}

export function Hud() {
  const room = useGame((g) => g.room);
  const setOverlay = useGame((g) => g.setOverlay);
  const openInspect = useGame((g) => g.openInspect);
  const items = useGame((g) => g.items.length);
  const clues = useGame((g) => g.clues.length);
  const objective = useObjective();
  const r = ROOMS[room];
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 px-4 sm:px-6 py-3 shrink-0">
      <div className="min-w-0">
        <div className="flex items-baseline gap-3 sm:block">
          <div className="label whitespace-nowrap">{t('hud.room', { n: r.index })}</div>
          <div className="serif text-lg sm:text-xl text-frost sm:truncate">{r.title}</div>
        </div>
        <button className="mt-0.5 text-left text-[11px] tracking-[.06em] text-bone/70 hover:text-frost transition-colors"
          onClick={() => objective.id && openInspect(objective.id)} disabled={!objective.id}>
          {objective.name ? (
            <><span className="inline-block w-1.5 h-1.5 rounded-full bg-ember mr-2 align-middle" />{t('hud.next')}: <span className="text-frost">{objective.name}</span> <span className="text-dim">— {t('hud.nextTap')}</span></>
          ) : (
            <span className="text-dim">{t('hud.roomDone')}</span>
          )}
        </button>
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
