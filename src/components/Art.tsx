import { memo } from 'react';
import type { ArtKind } from '../game/types';

/**
 * Minimal line-art glyphs. Everything is drawn in currentColor so hover/focus
 * states only need a colour change; dark red is reserved for meaningful details.
 */
const RED = '#a3161e';
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, vectorEffect: 'non-scaling-stroke' as const };
const Mass = { fill: 'currentColor', fillOpacity: 0.05, stroke: 'currentColor', strokeWidth: 1.2, vectorEffect: 'non-scaling-stroke' as const };

export interface ArtVariant { open?: boolean; stopped?: boolean; lit?: boolean; on?: boolean; alert?: boolean }

function Glyph({ kind, v }: { kind: ArtKind; v: ArtVariant }) {
  switch (kind) {
    case 'door':
      return (
        <g>
          <rect x="4" y="2" width="92" height="96" {...Mass} />
          {v.open ? (
            <>
              <rect x="10" y="8" width="80" height="90" fill="#000" fillOpacity=".85" stroke="none" />
              <path d="M10 8 L36 18 L36 92 L10 98 Z" {...Mass} />
            </>
          ) : (
            <>
              <rect x="12" y="8" width="76" height="90" {...S} />
              <rect x="70" y="44" width="10" height="14" {...S} />
              <circle cx="75" cy="47.5" r="1.4" fill={v.alert ? RED : 'currentColor'} stroke="none" />
              <path d="M20 20 H80 M20 80 H80" {...S} strokeOpacity=".3" />
            </>
          )}
        </g>
      );
    case 'clock':
      return (
        <g>
          <circle cx="50" cy="50" r="44" {...Mass} />
          <circle cx="50" cy="50" r="38" {...S} strokeOpacity=".4" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <line key={i} x1={50 + Math.sin(a) * 34} y1={50 - Math.cos(a) * 34} x2={50 + Math.sin(a) * 38} y2={50 - Math.cos(a) * 38} {...S} />;
          })}
          {v.stopped ? (
            <g>
              {/* 2:14 */}
              <line x1="50" y1="50" x2={50 + Math.sin((2.233 / 12) * Math.PI * 2) * 20} y2={50 - Math.cos((2.233 / 12) * Math.PI * 2) * 20} stroke={RED} strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <line x1="50" y1="50" x2={50 + Math.sin((14 / 60) * Math.PI * 2) * 31} y2={50 - Math.cos((14 / 60) * Math.PI * 2) * 31} stroke={RED} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            </g>
          ) : (
            <>
              <g className="clock-hands"><line x1="50" y1="50" x2="50" y2="30" {...S} strokeWidth={2} /></g>
              <g className="clock-hands-fast"><line x1="50" y1="50" x2="50" y2="17" {...S} /></g>
            </>
          )}
          <circle cx="50" cy="50" r="2" fill="currentColor" />
        </g>
      );
    case 'diary':
      return (
        <g>
          <path d="M8 30 L50 20 L92 30 L92 80 L50 90 L8 80 Z" {...Mass} />
          <path d="M50 20 V90" {...S} />
          <path d="M60 36 L84 32 M60 46 L84 42 M60 56 L78 53" {...S} strokeOpacity=".4" />
          <path d="M16 36 l4 2 l-3 3 l4 2 M16 50 l4 2 l-3 3" {...S} strokeOpacity=".5" />
        </g>
      );
    case 'phone':
      return (
        <g>
          <rect x="22" y="6" width="56" height="88" rx="8" {...Mass} />
          <rect x="28" y="16" width="44" height="64" {...S} strokeOpacity=".4" />
          <circle cx="66" cy="24" r="3" fill={RED} stroke="none" />
          <path d="M33 40 H60 M33 50 H55" {...S} strokeOpacity=".5" />
        </g>
      );
    case 'drawer':
      return (
        <g>
          <rect x="6" y="6" width="88" height="90" {...Mass} />
          <rect x="14" y="20" width="72" height="30" {...S} strokeOpacity={v.open ? 0.3 : 1} />
          {v.open ? <path d="M10 18 L90 18 L84 52 L16 52 Z" {...S} /> : <circle cx="50" cy="35" r="2.5" {...S} />}
          <path d="M14 96 V100 M86 96 V100" {...S} />
        </g>
      );
    case 'bed':
      return (
        <g>
          <path d="M2 30 V96 M98 50 V96" {...S} />
          <rect x="2" y="54" width="96" height="26" {...Mass} />
          <path d="M8 54 Q14 40 28 42 Q34 46 30 54" {...S} />
          <path d="M34 54 Q60 46 96 52" {...S} strokeOpacity=".5" />
          <path d="M2 30 Q2 22 10 22 L14 22 Q20 22 20 30 V54" {...S} />
        </g>
      );
    case 'window':
      return (
        <g>
          <rect x="6" y="4" width="88" height="92" {...Mass} />
          <rect x="12" y="10" width="76" height="80" fill="currentColor" fillOpacity={v.alert ? 0.1 : 0.04} stroke="none" />
          {[18, 36, 54, 72].map((y, i) => (
            <rect key={y} x="2" y={y + (i % 2) * 2} width="96" height="10" transform={`rotate(${i % 2 ? -3 : 2} 50 ${y})`} {...S} fill="#121417" />
          ))}
          {v.alert && <path d="M48 48 q2 -5 4 0 v12 h-4 z" fill="#000" stroke="none" />}
        </g>
      );
    case 'frame':
      return v.open ? (
        <g>
          <rect x="8" y="8" width="84" height="84" {...Mass} />
          <rect x="18" y="18" width="64" height="64" {...S} />
          <path d="M18 82 L40 50 L52 64 L60 56 L82 82" {...S} strokeOpacity=".5" />
          <path d="M50 18 V82" stroke={RED} strokeWidth="1" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        </g>
      ) : (
        <g>
          <rect x="8" y="8" width="84" height="84" {...Mass} />
          <path d="M8 8 L92 92 M92 8 L8 92" {...S} strokeOpacity=".25" />
          <path d="M40 8 L50 0 L60 8" {...S} />
        </g>
      );
    case 'coat':
      return (
        <g>
          <path d="M38 6 Q50 2 62 6 L80 24 L76 70 L24 70 L20 24 Z" {...Mass} />
          <path d="M50 6 V70 M38 6 L50 30 L62 6" {...S} strokeOpacity=".6" />
          <path d="M20 24 L10 58 M80 24 L90 58" {...S} />
          <path d="M24 70 V98 M76 70 V98 M24 74 H76" {...S} />
          <path d="M58 40 h6" stroke={RED} strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </g>
      );
    case 'desk':
      return (
        <g>
          <rect x="2" y="14" width="96" height="12" {...Mass} />
          <path d="M6 26 V98 M94 26 V98 M66 26 V70 H94" {...S} />
          <path d="M70 40 H90 M70 56 H90" {...S} strokeOpacity=".5" />
          {[10, 22, 40, 54].map((x, i) => <rect key={x} x={x} y={8 - (i % 2) * 2} width="12" height="7" transform={`rotate(${i % 2 ? 6 : -4} ${x} 10)`} {...S} strokeOpacity=".6" />)}
        </g>
      );
    case 'letter':
      return (
        <g>
          <path d="M10 18 L86 10 L92 82 L16 90 Z" {...Mass} />
          {[30, 42, 54, 66].map((y) => <path key={y} d={`M22 ${y + 2} L78 ${y - 4}`} {...S} strokeOpacity=".45" />)}
        </g>
      );
    case 'cabinet':
      return (
        <g>
          <rect x="6" y="2" width="88" height="96" {...Mass} />
          {[4, 34, 64].map((y, i) => (
            <g key={y}>
              <rect x="12" y={y + 4} width="76" height="26" {...S} strokeOpacity={v.open && i === 0 ? 0.3 : 1} />
              <rect x="40" y={y + 12} width="20" height="4" {...S} />
            </g>
          ))}
          {v.open && <path d="M6 6 L94 6 L98 34 L2 34 Z" {...Mass} />}
        </g>
      );
    case 'board':
      return (
        <g>
          <rect x="2" y="4" width="96" height="88" {...Mass} />
          {[[10, 12], [36, 16], [64, 10], [14, 50], [44, 48], [72, 52]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="20" height="24" transform={`rotate(${(i % 3) - 1 * 3} ${x} ${y})`} {...S} strokeOpacity=".6" />
          ))}
          <path d="M20 24 L46 28 L74 22 M24 62 L54 60" stroke={RED} strokeWidth=".8" vectorEffect="non-scaling-stroke" />
        </g>
      );
    case 'safe':
      return (
        <g>
          <rect x="6" y="6" width="88" height="88" {...Mass} />
          <rect x="16" y="16" width="68" height="68" {...S} strokeOpacity={v.open ? 0.3 : 1} />
          <circle cx="50" cy="50" r="14" {...S} />
          <path d="M50 36 V42" {...S} />
          {v.open && <path d="M16 16 L-6 24 L-6 76 L16 84" {...S} />}
        </g>
      );
    case 'lamp':
      return (
        <g>
          <path d="M20 30 L50 4 L80 30 Z" {...Mass} />
          <path d="M50 30 V90 M30 94 H70" {...S} />
          {v.lit && <path d="M20 30 L0 100 H100 L80 30" fill="#eef2f7" fillOpacity=".04" stroke="none" />}
        </g>
      );
    case 'folder':
      return <rect x="10" y="20" width="80" height="60" {...Mass} />;
    case 'monitors':
      return (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const x = 4 + (i % 2) * 48, y = 4 + Math.floor(i / 2) * 48;
            return (
              <g key={i}>
                <rect x={x} y={y} width="44" height="42" {...Mass} />
                <rect x={x + 4} y={y + 4} width="36" height="34" fill={v.on ? '#cfd8e3' : '#000'} fillOpacity={v.on ? 0.08 : 0.6} stroke="none" />
                {v.on && <path d={`M${x + 18 + i * 2} ${y + 34} v-12 q2 -5 4 0 v12`} {...S} />}
                {v.on && <text x={x + 6} y={y + 12} fontSize="5" fill="currentColor" fontFamily="monospace">CAM {i + 1}</text>}
              </g>
            );
          })}
          {v.on && <circle cx="94" cy="8" r="1.5" fill={RED} stroke="none" />}
        </g>
      );
    case 'camera':
      return (
        <g>
          <path d="M2 10 H98" {...S} />
          {[8, 32, 56, 80].map((x) => (
            <g key={x}>
              <path d={`M${x + 6} 10 V20`} {...S} />
              <rect x={x} y="20" width="14" height="10" transform={`rotate(18 ${x} 20)`} {...Mass} />
            </g>
          ))}
          <circle cx="94" cy="16" r="1.4" fill={RED} stroke="none" />
        </g>
      );
    case 'reel':
      return (
        <g>
          <rect x="4" y="20" width="92" height="76" {...Mass} />
          {[30, 70].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="46" r="16" {...S} />
              <circle cx={cx} cy="46" r="3" {...S} />
              {v.on && <circle cx={cx} cy="46" r="12" fill="currentColor" fillOpacity=".15" stroke="none" />}
            </g>
          ))}
          <path d="M30 62 L50 74 L70 62" {...S} strokeOpacity=".5" />
          {[20, 34, 48, 62].map((x) => <rect key={x} x={x} y="82" width="8" height="6" {...S} />)}
        </g>
      );
    case 'terminal':
      return (
        <g>
          <rect x="8" y="4" width="84" height="62" {...Mass} />
          <rect x="14" y="10" width="72" height="50" fill="#000" fillOpacity=".7" stroke="none" />
          {v.on && <path d="M20 22 H50 M20 32 H64 M20 42 h4" stroke="#cfd8e3" strokeOpacity=".7" strokeWidth="1" vectorEffect="non-scaling-stroke" />}
          <path d="M2 80 H98 L94 96 H6 Z" {...Mass} />
        </g>
      );
    case 'mirror':
      return (
        <g>
          <rect x="8" y="2" width="84" height="96" rx="40" {...Mass} />
          <rect x="16" y="10" width="68" height="80" rx="32" {...S} fill="#cfd8e3" fillOpacity=".04" strokeOpacity=".4" />
          {v.alert && <path d="M50 40 q6 0 6 8 q0 8 -6 8 q-6 0 -6 -8 q0 -8 6 -8 M38 86 q12 -26 24 0" {...S} strokeOpacity=".5" />}
        </g>
      );
    case 'mixer':
      return (
        <g>
          <path d="M2 30 L98 30 L94 92 L6 92 Z" {...Mass} />
          {[14, 30, 46, 62, 78].map((x) => (
            <g key={x}><path d={`M${x + 3} 42 V82`} {...S} strokeOpacity=".4" /><rect x={x} y={52 + (x % 20)} width="6" height="6" {...S} /></g>
          ))}
        </g>
      );
    case 'panel':
      return (
        <g>
          <rect x="4" y="2" width="92" height="96" {...Mass} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 12 + (i % 3) * 28, y = 14 + Math.floor(i / 3) * 40;
            const up = v.on && [1, 3, 4].includes(i);
            return (
              <g key={i}>
                <rect x={x} y={y} width="18" height="30" {...S} />
                <rect x={x + 5} y={up ? y + 4 : y + 16} width="8" height="10" fill={i === 2 ? RED : 'currentColor'} fillOpacity={i === 2 ? 0.7 : 0.4} stroke="none" />
              </g>
            );
          })}
        </g>
      );
    case 'fusebox':
      return (
        <g>
          <rect x="6" y="4" width="88" height="92" {...Mass} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="20" y={14 + i * 20} width="60" height="12" {...S} />
              {v.on && <rect x="34" y={17 + i * 20} width="32" height="6" fill="currentColor" fillOpacity=".5" stroke="none" />}
            </g>
          ))}
        </g>
      );
    case 'levers':
      return (
        <g>
          <rect x="2" y="30" width="96" height="40" {...Mass} />
          {[12, 36, 60, 84].map((x) => (
            <g key={x}>
              <path d={v.on ? `M${x} 50 L${x} 88` : `M${x} 50 L${x} 12`} {...S} strokeWidth={2} />
              <circle cx={x} cy={v.on ? 88 : 12} r="4" {...Mass} />
            </g>
          ))}
        </g>
      );
    case 'heater':
      return (
        <g>
          <rect x="6" y="30" width="88" height="56" {...Mass} />
          {[18, 30, 42, 54, 66, 78].map((x) => <path key={x} d={`M${x} 38 V78`} {...S} strokeOpacity=".6" />)}
          <path d="M40 30 Q44 10 50 -20 Q56 10 60 30" fill="#000" fillOpacity=".5" stroke={v.lit ? RED : 'currentColor'} strokeOpacity=".6" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </g>
      );
    case 'stairs':
      return (
        <g>
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${4 + i * 8} ${96 - i * 8.6} H${12 + i * 8} V${88 - i * 8.6}`} {...S} />
          ))}
          <path d="M4 96 L96 2" {...S} strokeOpacity=".3" />
        </g>
      );
    case 'plaque':
      return (
        <g>
          <rect x="2" y="10" width="96" height="80" {...Mass} />
          {[28, 44, 60, 76].map((y) => <path key={y} d={`M12 ${y} H${60 + (y % 30)}`} {...S} strokeOpacity=".5" />)}
        </g>
      );
    case 'table':
      return (
        <g>
          <rect x="2" y="30" width="96" height="10" {...Mass} />
          <path d="M8 40 V98 M92 40 V98" {...S} />
          <rect x="40" y="14" width="20" height="16" {...Mass} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${42 + i * 2} 14 V8`} {...S} strokeOpacity=".6" />)}
          {v.lit && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={42 + i * 2} cy="6" r=".9" fill="#f3c27a" stroke="none" />)}
          {[12, 24, 68, 80].map((x) => <rect key={x} x={x} y="26" width="8" height="4" transform={`rotate(${x % 7} ${x} 26)`} {...S} strokeOpacity=".6" />)}
        </g>
      );
    case 'chair':
      return <path d="M20 10 V90 M20 50 H80 V90" {...S} />;
    case 'crates':
      return (
        <g>
          {[[4, 52, 44, 44], [52, 52, 44, 44], [26, 10, 44, 42]].map(([x, y, w, h], i) => (
            <g key={i} transform={v.on ? `translate(${i === 2 ? 0 : (i ? 4 : -4)} 0)` : undefined}>
              <rect x={x} y={y} width={w} height={h} {...Mass} />
              <path d={`M${x} ${y} L${x + w} ${y + h} M${x + w} ${y} L${x} ${y + h}`} {...S} strokeOpacity=".35" />
            </g>
          ))}
        </g>
      );
    case 'maze':
      return (
        <g>
          <rect x="4" y="4" width="92" height="92" {...Mass} />
          <path d="M4 30 H40 M60 4 V40 M30 60 H96 M30 60 V96 M70 75 V96" {...S} strokeOpacity=".6" />
          <circle cx="78" cy="18" r="6" fill="#000" stroke={RED} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <circle cx={v.on ? 78 : 18} cy={v.on ? 18 : 80} r="5" fill="currentColor" fillOpacity=".7" />
        </g>
      );
  }
}

const NONE_RATIO: ArtKind[] = ['door', 'bed', 'desk', 'table', 'monitors', 'board', 'stairs', 'plaque', 'camera', 'cabinet', 'window', 'levers', 'panel', 'mixer', 'reel', 'terminal', 'heater', 'fusebox', 'mirror', 'coat', 'drawer', 'crates', 'maze'];

export const Art = memo(function Art({ kind, v = {} }: { kind: ArtKind; v?: ArtVariant }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio={NONE_RATIO.includes(kind) ? 'none' : 'xMidYMid meet'} aria-hidden>
      <Glyph kind={kind} v={v} />
    </svg>
  );
});
