import type { Cond, CondState } from './types';

function evalToken(tok: string, s: CondState): boolean {
  if (tok.startsWith('!')) return !evalToken(tok.slice(1), s);
  const solvedCount = Object.keys(s.solved).length;
  let m = /^s>=(\d+)$/.exec(tok);
  if (m) return solvedCount >= Number(m[1]);
  m = /^v:(r\d)>=(\d+)$/.exec(tok);
  if (m) return (s.visits[m[1]] ?? 0) >= Number(m[2]);
  const [kind, id] = [tok.slice(0, 2), tok.slice(2)];
  switch (kind) {
    case 'p:': return !!s.solved[id];
    case 'i:': return s.items.includes(id);
    case 'c:': return s.clues.includes(id);
    case 'f:': return !!s.flags[id];
    default:
      throw new Error(`Unknown condition token: ${tok}`);
  }
}

export function check(cond: Cond | undefined, s: CondState): boolean {
  if (!cond || cond.length === 0) return true;
  return cond.every((t) => evalToken(t, s));
}
