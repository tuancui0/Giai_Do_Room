import { useState } from 'react';
import { t } from '../../game/i18n';
import { Reorder, useDragControls } from 'framer-motion';
import type { PuzzleProps } from './PuzzleHost';
import { CLUES } from '../../game/data/clues';
import { audio } from '../../game/audio';

/** Drag cards into order (or use the arrow buttons — keyboard and touch friendly). */
export function OrderPuzzle({ def, submit }: PuzzleProps) {
  const [order, setOrder] = useState<string[]>(def.config.items);
  const memories = def.type === 'memories';

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[i], next[j]] = [next[j], next[i]];
    setOrder(next);
    audio.sfx('page');
  };

  return (
    <div>
      <Reorder.Group axis="y" values={order} onReorder={setOrder} className="space-y-2">
        {order.map((id, i) => (
          <Card key={id} id={id} index={i} total={order.length} move={move} memories={memories} />
        ))}
      </Reorder.Group>
      <div className="mt-4 flex justify-between items-center gap-3">
        <span className="text-[11px] text-dim">{memories ? t('order.earliest') : t('order.firstPage')} {t('order.help')}</span>
        <button className="btn btn-red" onClick={() => submit(order)}>{memories ? t('order.confess') : t('order.bind')}</button>
      </div>
    </div>
  );
}

function Card({ id, index, total, move, memories }: { id: string; index: number; total: number; move: (i: number, d: number) => void; memories: boolean }) {
  const controls = useDragControls();
  const c = CLUES[id];
  return (
    <Reorder.Item value={id} dragListener={false} dragControls={controls}
      className={`flex items-stretch gap-2 ${memories ? 'bg-ash/80 border border-white/10' : 'paper'} select-none`}>
      <button aria-label={t('order.drag')} onPointerDown={(e) => { e.preventDefault(); controls.start(e); }}
        className={`touch-none cursor-grab active:cursor-grabbing px-2 flex items-center ${memories ? 'text-dim' : 'text-[#6b6458]'}`}>⋮⋮</button>
      <div className="flex-1 py-3 pr-1">
        {memories && c.stamp && <div className="text-[10px] tracking-[.25em] uppercase text-ember mb-1">{c.stamp}</div>}
        <p className={`serif leading-snug ${memories ? 'text-bone/90 text-[1.02rem] italic' : 'text-[1.05rem]'}`}>{c.text}</p>
      </div>
      <div className="flex flex-col justify-center pr-1">
        <button className="px-2 py-1 disabled:opacity-20" disabled={index === 0} onClick={() => move(index, -1)} aria-label={t('order.up')}>▲</button>
        <button className="px-2 py-1 disabled:opacity-20" disabled={index === total - 1} onClick={() => move(index, 1)} aria-label={t('order.down')}>▼</button>
      </div>
    </Reorder.Item>
  );
}
