import type { PuzzleDef } from './types';
import * as M from './mechanics';

export interface CheckResult { ok: boolean }

/**
 * Validates a submitted puzzle state with the same pure mechanics the UI uses.
 * Action puzzles submit their move list and are replayed from the start, so a
 * tampered or stale state can never unlock progress.
 */
export function checkPuzzle(def: PuzzleDef, answer: any): CheckResult {
  const c = def.config;
  let ok = false;
  try {
    switch (def.type) {
      case 'timing': ok = M.timingWin(c, answer); break;
      case 'sliding': ok = Array.isArray(answer) && answer.length === c.size * c.size && M.slidingWin(answer); break;
      case 'rings': ok = Array.isArray(answer) && answer.length === c.start.length && M.ringsWin(answer); break;
      case 'perspective': ok = M.perspWin(c, answer); break;
      case 'jigsaw': ok = M.jigsawWin(c, answer); break;
      case 'shadow': ok = M.shadowWin(c, answer); break;
      case 'mirrors': ok = M.mirrorsWin(c, answer); break;
      case 'lights': ok = Array.isArray(answer) && answer.length === c.w * c.h && M.lightsWin(answer); break;
      case 'stealth': ok = M.stealthReplay(c, answer).won; break;
      case 'pipes': ok = M.pipesWin(c, answer); break;
      case 'push': ok = M.pushWin(c, M.pushReplay(c, answer)); break;
      case 'ice': ok = M.iceReplay(c, answer).won; break;
      case 'gravity': ok = M.gravityReplay(c, answer).won; break;
    }
  } catch {
    ok = false;
  }
  return { ok };
}
