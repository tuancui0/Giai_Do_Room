import { useState } from 'react';
import { t, LANGS } from '../../game/i18n';
import { useGame, saveNow } from '../../game/store';
import { CREDITS, ENDINGS } from '../../game/data/story';
import { Modal } from '../Modal';

export function SettingsPanel({ onClose }: { onClose: () => void }) {
  const settings = useGame((g) => g.settings);
  const update = useGame((g) => g.updateSettings);
  return (
    <Modal title={t('settings.title')} kicker={t('settings.kicker')} onClose={onClose} z={65}>
      <div className="space-y-6">
        <div>
          <div className="label mb-2">{t('settings.language')}</div>
          <div className="flex gap-2" role="radiogroup" aria-label={t('settings.language')}>
            {LANGS.map((l) => (
              <button key={l.id} role="radio" aria-checked={settings.lang === l.id} onClick={() => update({ lang: l.id })}
                className={`btn flex-1 !normal-case !tracking-[.08em] ${settings.lang === l.id ? '!border-ember text-frost' : ''}`}>{l.label}</button>
            ))}
          </div>
        </div>
        <label className="block">
          <div className="flex justify-between mb-2"><span className="label">{t('settings.volume')}</span><span className="text-[11px] text-dim">{Math.round(settings.volume * 100)}%</span></div>
          <input type="range" min={0} max={1} step={0.05} value={settings.volume}
            onChange={(e) => update({ volume: Number(e.target.value) })}
            className="w-full accent-[#a3161e]" />
        </label>
        <Toggle label={t('settings.mute')} on={settings.muted} set={(v) => update({ muted: v })} />
        <Toggle label={t('settings.reduce')} on={settings.reduceEffects} set={(v) => update({ reduceEffects: v })} />
        <p className="text-[11px] text-dim leading-relaxed">
          {t('settings.note')}
        </p>
      </div>
    </Modal>
  );
}

function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => set(!on)} className="w-full flex items-center justify-between gap-4 text-left">
      <span className="text-[12px] tracking-[.08em]">{label}</span>
      <span className={`relative w-10 h-5 border transition-colors ${on ? 'border-ember bg-blood/30' : 'border-white/20'}`}>
        <span className={`absolute top-0.5 w-3.5 h-3.5 transition-all ${on ? 'left-[22px] bg-frost' : 'left-0.5 bg-dim'}`} />
      </span>
    </button>
  );
}

export function Credits({ onClose }: { onClose: () => void }) {
  const endings = useGame((g) => g.endings);
  return (
    <Modal title={t('credits.title')} kicker="The Silent Room" onClose={onClose} z={65}>
      <dl className="space-y-4">
        {CREDITS.map(([k, v]) => (
          <div key={k}><dt className="label">{k}</dt><dd className="serif text-lg text-frost">{v}</dd></div>
        ))}
      </dl>
      <div className="mt-6 pt-4 border-t border-white/5">
        <div className="label mb-2">{t('credits.endings', { n: endings.length })}</div>
        <ul className="space-y-1 text-[12px]">
          {Object.values(ENDINGS).map((e) => (
            <li key={e.id} className={endings.includes(e.id) ? 'text-frost' : 'text-dim/50'}>
              {endings.includes(e.id) ? `${e.tag} — ${e.title}` : `${e.tag.split('—')[0]}— ? ? ?`}
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}

export function PauseMenu({ onClose }: { onClose: () => void }) {
  const push = useGame((g) => g.pushOverlay);
  const quit = useGame((g) => g.quitToMenu);
  const [saved, setSaved] = useState(false);
  return (
    <Modal title={t('pause.title')} kicker={t('pause.kicker')} onClose={onClose} z={50}>
      <nav className="flex flex-col">
        <button className="menu-link" onClick={onClose}>{t('pause.resume')}</button>
        <button className="menu-link" onClick={() => { saveNow(); setSaved(true); }}>{saved ? t('pause.saved') : t('pause.save')}</button>
        <button className="menu-link" onClick={() => push('journal')}>{t('pause.journal')}</button>
        <button className="menu-link" onClick={() => push('settings')}>{t('pause.settings')}</button>
        <button className="menu-link" onClick={quit}>{t('pause.quit')}</button>
      </nav>
      <p className="mt-4 text-[11px] text-dim">{t('pause.auto')}</p>
    </Modal>
  );
}
