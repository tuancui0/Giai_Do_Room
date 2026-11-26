import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useGame } from '../game/store';

export function Toast() {
  const toast = useGame((g) => g.toast);
  const [shown, setShown] = useState(toast);
  useEffect(() => {
    if (!toast) return;
    setShown(toast);
    const ms = Math.min(9000, 2600 + toast.text.length * 45);
    const t = window.setTimeout(() => setShown(null), ms);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 sm:bottom-10 z-[70] flex justify-center px-4" aria-live="polite">
      <AnimatePresence>
        {shown && (
          <motion.div
            key={shown.id}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`max-w-xl text-center px-5 py-3 ${shown.tone === 'whisper'
              ? 'serif italic text-xl text-[#e3b9bc] [text-shadow:0_0_18px_rgba(163,22,30,.8)]'
              : 'panel text-[12px] tracking-[.08em] text-bone'}`}
          >
            {shown.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
