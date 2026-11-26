import { motion } from 'framer-motion';
import { t } from '../game/i18n';
import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  title?: ReactNode;
  kicker?: ReactNode;
  onClose?: () => void;
  children: ReactNode;
  wide?: boolean;
  z?: number;
  footer?: ReactNode;
}

/** Shared dialog shell: fades in, traps initial focus, closes on Escape/backdrop. */
export function Modal({ title, kicker, onClose, children, wide, z = 40, footer }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    return () => prev?.focus?.();
  }, []);
  useEffect(() => {
    if (!onClose) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); onClose(); }
    };
    window.addEventListener('keydown', h, true);
    return () => window.removeEventListener('keydown', h, true);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 flex items-end sm:items-center justify-center p-0 sm:p-6"
      style={{ zIndex: z }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
    >
      <div className="absolute inset-0 bg-black/75" onClick={onClose} />
      <motion.div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        className={`panel relative w-full ${wide ? 'sm:max-w-4xl' : 'sm:max-w-xl'} max-h-[92dvh] flex flex-col outline-none`}
        initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {(title || onClose) && (
          <header className="flex items-start justify-between gap-4 px-5 pt-5 pb-3 border-b border-white/5">
            <div className="min-w-0">
              {kicker && <div className="label mb-1">{kicker}</div>}
              {title && <h2 className="serif text-2xl text-frost leading-tight">{title}</h2>}
            </div>
            {onClose && (
              <button className="btn btn-ghost !px-2 !py-1 shrink-0" onClick={onClose} aria-label={t('common.close')}>✕</button>
            )}
          </header>
        )}
        <div className="overflow-y-auto px-5 py-4 flex-1">{children}</div>
        {footer && <footer className="px-5 py-3 border-t border-white/5">{footer}</footer>}
      </motion.div>
    </motion.div>
  );
}
