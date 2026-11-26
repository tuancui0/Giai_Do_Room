import { lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from './game/store';
import { MainMenu } from './components/MainMenu';
import { Toast } from './components/Toast';

// The gameplay bundle (rooms, puzzles, overlays) loads lazily after the menu paints.
const Game = lazy(() => import('./components/Game').then((m) => ({ default: m.Game })));
const Intro = lazy(() => import('./components/Intro').then((m) => ({ default: m.Intro })));
const Ending = lazy(() => import('./components/Ending').then((m) => ({ default: m.Ending })));

// Warm the chunk while the player reads the menu.
if (typeof window !== 'undefined') window.setTimeout(() => { void import('./components/Game'); void import('./components/Intro'); }, 1500);

export default function App() {
  const screen = useGame((g) => g.screen);
  const lang = useGame((g) => g.settings.lang);
  return (
    <div key={lang} className="h-full">
      <AnimatePresence mode="wait">
        <motion.div key={screen} className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          <Suspense fallback={<div className="h-full bg-ink" />}>
            {screen === 'menu' && <MainMenu />}
            {screen === 'intro' && <Intro />}
            {screen === 'game' && <Game />}
            {screen === 'ending' && <Ending />}
          </Suspense>
        </motion.div>
      </AnimatePresence>
      <Toast />
    </div>
  );
}
