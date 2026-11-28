import { useGame } from '../game/store';
import { t } from '../game/i18n';
import { ROOMS } from '../game/data/rooms';
import { ITEMS } from '../game/data/items';
import { PUZZLES } from '../game/data/puzzles';
import { check } from '../game/conditions';
import { Modal } from './Modal';
import { Art } from './Art';
import { artVariant, useCondState } from './Scene';

export function InspectPanel() {
  const id = useGame((g) => g.inspect);
  const roomId = useGame((g) => g.room);
  const close = useGame((g) => g.openInspect);
  const run = useGame((g) => g.runAction);
  const useItem = useGame((g) => g.useItem);
  const s = useCondState();
  if (!id) return null;
  const h = ROOMS[roomId].hotspots.find((x) => x.id === id);
  if (!h) return null;
  const st = h.states.find((x) => check(x.when, s));
  const actions = (st?.actions ?? []).filter((a) => {
    if (!check(a.when, s)) return false;
    if (a.type === 'effect' && !a.repeatable && s.flags[`done:${a.id}`]) return false;
    return true;
  });

  return (
    <Modal title={h.name} kicker={t('inspect.kicker', { n: ROOMS[roomId].index })} onClose={() => close(null)} z={30}>
      <div className="flex gap-5 items-start">
        <div className="hidden sm:block w-24 h-24 shrink-0 text-bone/70 p-2 border border-white/5">
          <Art kind={h.art} v={artVariant(h, roomId, s)} />
        </div>
        <p className="serif text-[1.15rem] leading-relaxed text-bone/90 whitespace-pre-line">{st?.text}</p>
      </div>

      {actions.length > 0 && (
        <div className="mt-5 flex flex-col gap-2">
          {actions.map((a, i) => {
            const solved = a.type === 'puzzle' && s.solved[a.puzzle];
            return (
              <button
                key={i}
                className={`btn justify-between ${a.type === 'puzzle' && !solved ? 'btn-red' : ''}`}
                onClick={() => run(a)}
              >
                <span>{a.label}</span>
                <span className="text-[10px] tracking-[.2em] text-dim">
                  {a.type === 'puzzle' ? PUZZLES[a.puzzle].kind : a.type === 'goto' ? '→' : a.type === 'read' ? t('inspect.read') : ''}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {s.items.length > 0 && (
        <div className="mt-6">
          <div className="label mb-2">{t('inspect.useItem')}</div>
          <div className="flex flex-wrap gap-2">
            {s.items.map((it) => (
              <button key={it} className={`btn !text-[11px] !tracking-[.1em] !normal-case ${h.uses?.[it] && !s.flags[`done:${h.uses[it].id}`] && check(h.uses[it].when, s) ? 'btn-red' : ''}`} onClick={() => useItem(h.id, it)}>
                {ITEMS[it].name}
              </button>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
}
