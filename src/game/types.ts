export type RoomId = 'r1' | 'r2' | 'r3' | 'r4' | 'r5';

/**
 * A condition is a list of tokens that must ALL be true.
 *  p:id   puzzle solved          i:id  item held
 *  c:id   clue known             f:id  flag set
 *  s>=N   solved puzzle count    v:r1>=N visits to room
 *  !tok   negation
 */
export type Cond = string[];

export interface Effect {
  clues?: string[];
  items?: string[];
  removeItems?: string[];
  flags?: string[];
  /** Opens the document viewer on this clue after applying. */
  show?: string;
  /** Short line shown as a toast. */
  message?: string;
  sfx?: SfxName;
}

export type Action =
  | { type: 'puzzle'; label: string; puzzle: string; when?: Cond }
  | { type: 'effect'; label: string; id: string; effect: Effect; when?: Cond; repeatable?: boolean }
  | { type: 'read'; label: string; clue: string; when?: Cond }
  | { type: 'goto'; label: string; room: RoomId; when?: Cond }
  | { type: 'decision'; label: string; when?: Cond };

export interface HotState {
  when?: Cond;
  text: string;
  actions?: Action[];
}

export type ArtKind =
  | 'door' | 'clock' | 'diary' | 'phone' | 'drawer' | 'bed' | 'window' | 'frame' | 'coat'
  | 'desk' | 'letter' | 'cabinet' | 'board' | 'safe' | 'lamp' | 'folder'
  | 'monitors' | 'camera' | 'reel' | 'terminal' | 'mirror' | 'mixer'
  | 'panel' | 'fusebox' | 'levers' | 'heater' | 'stairs' | 'plaque'
  | 'table' | 'chair' | 'crates' | 'maze';

export interface Hotspot {
  id: string;
  name: string;
  art: ArtKind;
  x: number; y: number; w: number; h: number; // percent of scene
  when?: Cond;
  states: HotState[];
  /** item id -> effect when the player uses that item here */
  uses?: Record<string, { effect: Effect; when?: Cond; id: string }>;
}

export interface EnterEvent { id: string; when?: Cond; text: string }

export interface AmbienceProfile {
  base: number;      // drone frequency
  hum: number;       // electrical hum gain 0..1
  tick: boolean;     // clock ticking
  noise: number;     // room tone gain 0..1
  footsteps: boolean;
}

export interface RoomDef {
  id: RoomId;
  index: string;
  title: string;
  subtitle: string;
  unlock: Cond;
  /** extra darkness 0..1 for the flashlight overlay */
  dark: number | ((s: CondState) => number);
  ambience: AmbienceProfile;
  hotspots: Hotspot[];
  enter?: EnterEvent[];
}

export type PuzzleType =
  | 'timing' | 'sliding' | 'rings' | 'perspective' | 'jigsaw' | 'shadow'
  | 'mirrors' | 'lights' | 'stealth' | 'pipes' | 'push' | 'ice' | 'gravity';

export interface PuzzleDef {
  id: string;
  room: RoomId;
  title: string;
  kind: string; // display category
  type: PuzzleType;
  /** The goal, in one line. */
  prompt: string;
  /** How to operate the puzzle, in one line. */
  controls: string;
  config: any;
  /** Unused for self-checking puzzles (the mechanics module decides). */
  solution: any;
  /** Shown when an attempt fails (being seen, missing a mark…). */
  wrong: string[];
  hints: [string, string, string];
  onSolve: Effect;
  reveal: string;
}

export interface ItemDef { id: string; name: string; text: string }

export type ClueKind = 'document' | 'observation' | 'message' | 'memory' | 'letter';

export interface ClueDef {
  id: string;
  title: string;
  text: string;
  room: RoomId;
  kind: ClueKind;
  /** memory chronology key */
  order?: number;
  stamp?: string;
}

export interface CondState {
  solved: Record<string, boolean>;
  items: string[];
  clues: string[];
  flags: Record<string, boolean>;
  visits: Record<string, number>;
}

export type SfxName =
  | 'click' | 'pickup' | 'open' | 'success' | 'fail' | 'whisper' | 'buzz' | 'door' | 'page' | 'thud';

export type EndingId = 'denial' | 'acceptance' | 'release';
