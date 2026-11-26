import { useEffect, useMemo } from 'react';
import { t } from '../game/i18n';
import { AnimatePresence } from 'framer-motion';
import { useGame, type Overlay } from '../game/store';
import { ROOMS } from '../game/data/rooms';
import { check } from '../game/conditions';
import { Hud } from './Hud';
import { Scene, hotspotCalls, useCondState } from './Scene';
import { InspectPanel } from './InspectPanel';
import { DocViewer } from './DocViewer';
import { Decision } from './Decision';
import { PuzzleHost } from './puzzles/PuzzleHost';
import { Inventory } from './overlays/Inventory';
import { Journal } from './overlays/Journal';
import { Board } from './overlays/Board';
import { MapView } from './overlays/MapView';
import { PauseMenu, SettingsPanel, Credits } from './overlays/System';

const KEYS: Record<string, Exclude<Overlay, null>> = { i: 'inventory', j: 'journal', b: 'board', m: 'map' };

function OverlayLayer() {
  const overlay = useGame((g) => g.overlay);
  const pop = useGame((g) => g.popOverlay);
  return (
    <AnimatePresence>
      {overlay === 'inventory' && <Inventory key="inv" onClose={pop} />}
      {overlay === 'journal' && <Journal key="jr" onClose={pop} />}
      {overlay === 'board' && <Board key="bd" onClose={pop} />}
      {overlay === 'map' && <MapView key="map" onClose={pop} />}
      {overlay === 'pause' && <PauseMenu key="pause" onClose={pop} />}
      {overlay === 'settings' && <SettingsPanel key="set" onClose={pop} />}
      {overlay === 'credits' && <Credits key="cr" onClose={pop} />}
    </AnimatePresence>
  );
}

/** Touch / small-screen helper: every visible object as a chip, so nothing tiny is hard to hit. */
function ObjectChips() {
  const room = useGame((g) => g.room);
  const open = useGame((g) => g.openInspect);
  const s = useCondState();
  const list = useMemo(() => ROOMS[room].hotspots.filter((h) => check(h.when, s)), [room, s]);
  return (
    <div className="md:hidden flex gap-2 overflow-x-auto px-4 pb-4 pt-1 shrink-0" aria-label={t('game.objects')}>
      {list.map((h) => (
        <button key={h.id} className="btn !py-2 !px-3 !text-[10px] whitespace-nowrap relative" onClick={() => open(h.id)}>
          {hotspotCalls(h, s) && <span className="w-1.5 h-1.5 rounded-full bg-ember" />}
          {h.name}
        </button>
      ))}
    </div>
  );
}

export function Game() {
  const room = useGame((g) => g.room);
  const reduce = useGame((g) => g.settings.reduceEffects);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const g = useGame.getState();
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === 'Escape') {
        if (!g.overlay && !g.puzzle && !g.inspect && !g.doc && !g.decision) g.setOverlay('pause');
        return;
      }
      if (g.puzzle || g.doc || g.decision || e.ctrlKey || e.metaKey || e.altKey) return;
      const o = KEYS[e.key.toLowerCase()];
      if (o) { g.openInspect(null); g.overlay === o ? g.setOverlay(null) : g.setOverlay(o); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <div className={`h-full flex flex-col ${reduce ? 'reduce' : ''}`}>
      <Hud />
      <main className="flex-1 min-h-0 flex flex-col md:items-center md:justify-center pb-3">
        {/* Phones: the room is drawn wider than the screen and pans sideways, so objects stay large enough to tap. */}
        <div className="overflow-x-auto md:overflow-visible px-4 w-full md:w-auto" aria-label={t('game.roomView')}>
          <div className="w-[170vw] max-w-[1100px] md:max-w-none md:w-[min(calc(100vw-32px),calc((100dvh-150px)*16/9))]">
            <AnimatePresence mode="wait">
              <Scene key={room} roomId={room} />
            </AnimatePresence>
          </div>
        </div>
        <p className="md:hidden text-[10px] tracking-[.2em] uppercase text-dim/70 px-4 pt-2">{t('game.swipe')}</p>
      </main>
      <ObjectChips />
      <AnimatePresence>
        <InspectPanel key="inspect" />
      </AnimatePresence>
      <PuzzleHost />
      <Decision />
      <OverlayLayer />
      <DocViewer />
    </div>
  );
}
