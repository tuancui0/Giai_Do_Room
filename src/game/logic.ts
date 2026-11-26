import type { PuzzleDef } from './types';
import { foldAccents } from './i18n/fold';

export interface CheckResult { ok: boolean; nudge?: string }

export const normText = (s: string) =>
  foldAccents(s).toUpperCase().replace(/[^A-Z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

const sameArray = <T,>(a: T[], b: T[]) => a.length === b.length && a.every((v, i) => v === b[i]);

/** Key used to look up a puzzle's `nudges` map for a given wrong answer. */
function nudgeKey(def: PuzzleDef, answer: any): string | null {
  switch (def.type) {
    case 'clock': return `${answer.h}:${answer.m}`;
    case 'code': case 'cameras': return String(answer);
    case 'cipher': case 'text': return normText(String(answer));
    case 'fuses': return Object.values(answer as Record<string, number | null>).includes(30) ? 'has30' : null;
    default: return null;
  }
}

export function checkPuzzle(def: PuzzleDef, answer: any): CheckResult {
  let ok = false;
  switch (def.type) {
    case 'clock':
      ok = answer.h === def.solution.h && answer.m === def.solution.m;
      break;
    case 'order': case 'memories': case 'levers':
      ok = sameArray(answer as string[], def.solution as string[]);
      break;
    case 'tones':
      ok = sameArray(answer as number[], def.solution as number[]);
      break;
    case 'switches':
      ok = sameArray(answer as boolean[], def.solution as boolean[]);
      break;
    case 'code': case 'cameras':
      ok = (def.solution as string[]).includes(String(answer));
      break;
    case 'cipher':
    case 'text':
      ok = (def.solution as string[]).map(normText).includes(normText(String(answer)));
      break;
    case 'select': {
      const a = [...(answer as string[])].sort();
      const s = [...(def.solution as string[])].sort();
      ok = sameArray(a, s);
      break;
    }
    case 'fuses': {
      const sol = def.solution as Record<string, number>;
      ok = Object.keys(sol).every((k) => answer[k] === sol[k]);
      break;
    }
  }
  if (ok) return { ok };
  const key = nudgeKey(def, answer);
  return { ok, nudge: key && def.nudges ? def.nudges[key] : undefined };
}

/** Panel rules for puzzle p10 (used by the verifier to prove uniqueness). */
export function panelRulesHold(on: boolean[], stairs = 11): boolean {
  const [b1, b2, b3, b4, b5, b6] = on;
  const count = on.filter(Boolean).length;
  const sum = on.reduce((acc, v, i) => acc + (v ? i + 1 : 0), 0);
  return !b3 && count === 3 && !(b1 && b2) && (!b4 || b5) && (!b6 || !b1) && sum === stairs;
}
