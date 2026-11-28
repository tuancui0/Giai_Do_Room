/* Pictures used by the sliding, jigsaw and ring puzzles. Drawn once, sliced with viewBox. */

/** Birthday photograph — viewBox 0 0 300 300 */
export function PhotoArt() {
  return (
    <g>
      <rect width="300" height="300" fill="#d8d2c4" />
      <rect width="300" height="300" fill="url(#photoFade)" />
      <defs>
        <radialGradient id="photoFade" cx="50%" cy="45%" r="70%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#3a3127" stopOpacity=".55" />
        </radialGradient>
      </defs>
      {/* window light */}
      <rect x="200" y="20" width="70" height="90" fill="#efe9dc" stroke="#8d8270" strokeWidth="3" />
      <path d="M235 20 V110 M200 65 H270" stroke="#8d8270" strokeWidth="3" />
      {/* the man in the grey coat */}
      <path d="M196 300 L200 170 Q205 140 232 136 Q262 140 266 170 L272 300 Z" fill="#5b5f66" />
      <circle cx="233" cy="112" r="24" fill="#b9a993" />
      <path d="M214 104 Q233 84 252 104" stroke="#3b342c" strokeWidth="8" fill="none" />
      <path d="M223 122 Q233 130 243 122" stroke="#5a4a3c" strokeWidth="2.5" fill="none" />
      {/* the girl */}
      <path d="M78 300 L86 205 Q92 178 120 176 Q148 178 152 205 L160 300 Z" fill="#9c2e33" />
      <circle cx="119" cy="148" r="28" fill="#c9b69c" />
      <path d="M90 140 Q119 106 148 140 L150 176 Q140 160 140 150 Q119 130 98 150 Q98 160 88 176 Z" fill="#4a3a2c" />
      {/* paper crown */}
      <path d="M93 122 L99 96 L109 114 L119 90 L129 114 L139 96 L145 122 Z" fill="#e6c55a" stroke="#8a6d1f" strokeWidth="2" />
      <circle cx="110" cy="148" r="2.5" fill="#2a221b" /><circle cx="128" cy="148" r="2.5" fill="#2a221b" />
      <ellipse cx="128" cy="164" rx="6" ry="4" fill="#7a3b33" />
      {/* cake with candles */}
      <rect x="40" y="236" width="140" height="44" rx="6" fill="#f2ede3" stroke="#8d8270" strokeWidth="3" />
      <path d="M40 250 Q75 262 110 250 Q145 238 180 250" stroke="#d58f9a" strokeWidth="6" fill="none" />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <rect x={54 + i * 18} y="214" width="5" height="22" fill="#6f8fb3" />
          <path d={`M${56.5 + i * 18} 202 q5 8 0 12 q-5 -4 0 -12`} fill="#f0b24a" />
        </g>
      ))}
      {/* table edge */}
      <rect x="0" y="278" width="300" height="22" fill="#6b5a45" />
    </g>
  );
}

/** Floor plan of the house — viewBox 0 0 300 200 */
export function PlanArt() {
  const wall = { stroke: '#1d1b17', strokeWidth: 5, fill: 'none', strokeLinecap: 'square' as const };
  const label = { fontSize: 13, fill: '#3a332a', fontFamily: 'IBM Plex Mono, monospace', letterSpacing: 1 };
  return (
    <g>
      <rect width="300" height="200" fill="#e6e2d8" />
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${i * 20} 0 V200`} stroke="#c9c3b4" strokeWidth=".6" />)}
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 ${i * 20} H300`} stroke="#c9c3b4" strokeWidth=".6" />)}
      {/* outer walls */}
      <rect x="12" y="12" width="276" height="176" {...wall} />
      {/* interior walls with door gaps */}
      <path d="M110 12 V70 M110 90 V188" {...wall} />
      <path d="M200 12 V120 M200 140 V188" {...wall} />
      <path d="M12 100 H50 M70 100 H110" {...wall} />
      <path d="M200 100 H288" {...wall} />
      {/* stair symbol */}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${125 + i * 10} 150 V180`} stroke="#1d1b17" strokeWidth="1.5" />)}
      <path d="M120 165 H190" stroke="#1d1b17" strokeWidth="1.5" markerEnd="url(#arrow)" />
      <defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#1d1b17" /></marker></defs>
      {/* bed, desk, screens */}
      <rect x="24" y="24" width="30" height="50" fill="none" stroke="#1d1b17" strokeWidth="2" />
      <rect x="130" y="28" width="50" height="22" fill="none" stroke="#1d1b17" strokeWidth="2" />
      {[0, 1, 2].map((i) => <rect key={i} x={214 + i * 22} y="24" width="16" height="12" fill="none" stroke="#1d1b17" strokeWidth="2" />)}
      {/* a room with no door */}
      <path d="M215 150 L275 150 L275 178 L215 178 Z" fill="#c7bfae" stroke="#1d1b17" strokeWidth="2" strokeDasharray="4 3" />
      <text x="225" y="168" {...label} fontSize={10}>?</text>
      <text x="22" y="94" {...label}>01</text>
      <text x="122" y="94" {...label}>02</text>
      <text x="212" y="94" {...label}>03</text>
      <text x="22" y="180" {...label}>04</text>
      {/* front door mark */}
      <circle cx="150" cy="188" r="6" fill="#a3161e" />
      {/* pencil square behind the corkboard */}
      <rect x="160" y="60" width="22" height="22" fill="none" stroke="#6b6458" strokeWidth="1.5" strokeDasharray="3 2" />
    </g>
  );
}

/** Keyhole picture split across three rings — viewBox 0 0 240 240, centred at 120,120 */
export function KeyholeArt() {
  return (
    <g>
      <circle cx="120" cy="120" r="112" fill="#1b1a17" />
      <circle cx="120" cy="120" r="104" fill="none" stroke="#8a6d3b" strokeWidth="3" strokeDasharray="2 6" />
      {/* keyhole spans all three rings */}
      <circle cx="120" cy="92" r="26" fill="#000" stroke="#c9a45c" strokeWidth="3" />
      <path d="M104 106 L94 212 L146 212 L136 106 Z" fill="#000" stroke="#c9a45c" strokeWidth="3" strokeLinejoin="round" />
      {/* orientation marks: a line from top to bottom and a red star at the top */}
      <path d="M120 10 V58" stroke="#c9a45c" strokeWidth="3" />
      <path d="M120 8 l5 12 h-10 z" fill="#a3161e" />
      <path d="M40 60 L72 84 M200 60 L168 84" stroke="#c9a45c" strokeWidth="2" />
      <path d="M26 150 Q60 150 78 170 M214 150 Q180 150 162 170" stroke="#c9a45c" strokeWidth="2" fill="none" />
    </g>
  );
}
