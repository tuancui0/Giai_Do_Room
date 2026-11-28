import type { PuzzleDef } from '../types';

/* Shadow sculpture: a key drawn in 2D, every point pushed to a different depth.
 * Seen head-on (yaw 0, pitch 0) the shadow is a key; from anywhere else, a tangle. */
function keySculpture(): [number, number, number][][] {
  const z = (i: number) => Math.round(Math.sin(i * 1.7 + 0.4) * 80) / 100;
  let k = 0;
  const bow: [number, number, number][] = Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return [-0.55 + Math.cos(a) * 0.3, Math.sin(a) * 0.3, z(k++)];
  });
  const shaft: [number, number, number][] = [[-0.25, 0, z(k++)], [0.15, 0, z(k++)], [0.45, 0, z(k++)], [0.85, 0, z(k++)]];
  const tooth1: [number, number, number][] = [[0.55, 0, z(k++)], [0.55, 0.26, z(k++)], [0.65, 0.26, z(k++)], [0.65, 0, z(k++)]];
  const tooth2: [number, number, number][] = [[0.75, 0, z(k++)], [0.75, 0.18, z(k++)], [0.85, 0.18, z(k++)]];
  return [bow, shaft, tooth1, tooth2];
}

const list: PuzzleDef[] = [
  // ═════════ ROOM 01 — THE AWAKENING
  {
    id: 'p1', room: 'r1', title: 'The Backward Clock', kind: 'Timing', type: 'timing',
    prompt: 'Stop each spinning hand exactly on its red mark.',
    controls: 'Press STOP (or Space) when the moving hand covers its red mark. Minute hand first, then the hour hand.',
    config: {
      hands: [
        { kind: 'minute', speed: -150, target: 84, start: 210 },
        { kind: 'hour', speed: -95, target: 67, start: 290 },
      ],
      tolerance: 9,
    },
    solution: null,
    wrong: ['Missed. The hand slips past the mark and keeps spinning.', 'Too early — or too late. Watch the hand, not the button.'],
    hints: ['Watch one full turn before you press. The hand moves at a steady speed.', 'Press slightly before the hand reaches the mark — your finger is slower than you think.', 'Only the moving hand matters. Once it stops on its mark, the next one starts.'],
    onSolve: { items: ['brass-key'], clues: ['m-fire'], sfx: 'success' },
    reveal: 'The hands lock at 2:14 and stop spinning. The back of the clock swings open: a small brass key, taped in place.\n\nAnd a smell you know from somewhere: hot dust, melting plastic. Fourteen minutes past two. You were awake then. You were not in this room.',
  },
  {
    id: 'p2', room: 'r1', title: 'The Torn Photograph', kind: 'Spatial · Sliding tiles', type: 'sliding',
    prompt: 'Rebuild the photograph. The small picture shows what it should look like.',
    controls: 'Tap a tile next to the empty gap to slide it in.',
    config: { size: 3, scramble: 'ULDRDLDRURRDDRURRRUURURRRRDRDRRUUULLULLDLDDDLDRUULDDDLLURDDL', image: 'photo' },
    solution: null,
    wrong: [],
    hints: ['Finish the top row first, and don’t touch it again.', 'Then the left column. The last four tiles can be cycled around the gap.', 'Rotate the last 2×2 block around the gap until it clicks.'],
    onSolve: { items: ['door-dial'], sfx: 'success' },
    reveal: 'The photograph is whole: a girl in a paper crown blowing out candles, and behind her a man in a grey coat.\n\nYou know her face. You can’t find her name. Taped to the back of the frame is a brass ring with notches cut into it — the missing part of a lock.',
  },
  {
    id: 'p3', room: 'r1', title: 'The Ring Lock', kind: 'Spatial · Rotation', type: 'rings',
    prompt: 'Turn the rings until the drawing lines up into one keyhole.',
    controls: 'Tap a ring button to turn it. Some rings drag their neighbour with them — watch which ones move.',
    config: { steps: 8, start: [5, 3, 6], links: [[0, 1], [1, 2], [2]] },
    solution: null,
    wrong: [],
    hints: ['The inner ring button turns only the inner ring. Leave it for last.', 'Fix the outer ring first, then the middle one, then the inner one.', 'Outer button until the outer ring is straight; middle button until the middle is straight; then the inner.'],
    onSolve: { flags: ['door1'], sfx: 'door' },
    reveal: 'The rings click into a single keyhole and the bolt pulls back with a sound like a breath let out.\n\nYou realise the room you woke in is a girl’s room. A paper crown on the shelf. Glow-in-the-dark stars. You are a grown man. You do not know whose bed you slept in.',
  },

  // ═════════ ROOM 02 — THE FORGOTTEN OFFICE
  {
    id: 'p4', room: 'r2', title: 'The Red Threads', kind: 'Perspective', type: 'perspective',
    prompt: 'The red threads on the board only make sense from one spot. Find it.',
    controls: 'Drag across the picture (or use the arrow keys) to move where you stand. Near pieces move fast, far ones slowly.',
    config: {
      target: { x: 0.68, y: 0.32 }, start: { x: 0.18, y: 0.8 }, tol: 0.045,
      depths: [0.0, 0.9, -0.75, 0.55, -0.45, 1.2, -1.0, 0.3],
      // An eye, broken into eight strokes (viewBox 0 0 200 120)
      strokes: [
        'M30 60 Q100 5 170 60',
        'M30 60 Q100 115 170 60',
        'M100 32 a28 28 0 1 1 -0.1 0',
        'M100 48 a12 12 0 1 1 -0.1 0',
        'M100 10 L100 22',
        'M60 20 L66 31',
        'M140 20 L134 31',
        'M176 60 L192 60',
      ],
    },
    solution: null,
    wrong: [],
    hints: ['Move slowly and watch the pieces: they all slide toward one point as you get closer.', 'The answer is up and to the right of where you start.', 'Stop when the pieces form an eye.'],
    onSolve: { items: ['plan-pieces'], sfx: 'whisper' },
    reveal: 'From exactly here the threads stop being a mess: they draw an eye, looking down at the desk.\n\nIn the desk drawer, someone has cut a floor plan of this house into pieces.',
  },
  {
    id: 'p5', room: 'r2', title: 'The Floor Plan', kind: 'Spatial · Jigsaw', type: 'jigsaw',
    prompt: 'Put the floor plan back together: every piece in its place, the right way up.',
    controls: 'Drag a piece onto the board, or tap a piece then tap a square. Tap a placed piece to rotate it.',
    config: { cols: 3, rows: 2, startRot: [1, 3, 2, 0, 3, 1], tray: [4, 1, 5, 0, 3, 2], image: 'plan' },
    solution: null,
    wrong: [],
    hints: ['The red dot marks the front door. It belongs on the bottom edge.', 'Corner pieces have walls on two outside edges.', 'Lines that cross between pieces must meet.'],
    onSolve: { flags: ['plan'], clues: ['m-inspect'], sfx: 'success' },
    reveal: 'Five rooms. A bedroom, an office, a room of screens, a cellar, and one more that has no door on the plan at all.\n\nOn the back is an electrical inspection, signed by the owner of the house: E. Ward — the same name sewn into the coat. And in pencil, a square drawn behind the corkboard.',
  },
  {
    id: 'p6', room: 'r2', title: 'The Shadow', kind: 'Perspective · 3D', type: 'shadow',
    prompt: 'Turn the wire sculpture until its shadow fills the outline on the wall.',
    controls: 'Drag on the sculpture to turn it: left–right spins it, up–down tilts it.',
    config: { start: { yaw: 70, pitch: -40 }, tol: 8, strokes: keySculpture() },
    solution: null,
    wrong: [],
    hints: ['Fix one direction at a time. First spin left–right until the shadow is as wide as the outline.', 'Then tilt up–down until it is as tall.', 'The outline is a key.'],
    onSolve: { items: ['observation-key'], clues: ['m-rewire', 'c-elec'], sfx: 'open' },
    reveal: 'The shadow becomes a key, and the safe behind the corkboard swings open: a long key tagged OBS., and a letter from an electrician. “We declined the job. We did not touch your panel.”\n\nBut someone told her the panel had been fixed by a professional. Someone in a grey coat.',
  },

  // ═════════ ROOM 03 — THE OBSERVATION ROOM
  {
    id: 'p7', room: 'r3', title: 'The Beam', kind: 'Spatial · Light', type: 'mirrors',
    prompt: 'Guide the beam from the lamp to the red sensor.',
    controls: 'Tap a mirror to flip it between ╱ and ╲. The beam updates instantly.',
    config: {
      w: 7, h: 5,
      walls: [[3, 0], [0, 4], [6, 2]],
      source: { x: 0, y: 1, dir: 'R' },
      target: [6, 4],
      mirrors: [[2, 1], [5, 1], [2, 3], [1, 3], [4, 3], [5, 2], [4, 4]],
      start: ['/', '/', '/', '\\', '/', '\\', '/'],
    },
    solution: null,
    wrong: [],
    hints: ['Follow the beam from the lamp. Fix the first mirror it hits, then the next.', 'The beam has to go down twice before it can reach the bottom row.', 'Every mirror the beam touches on the way should be ╲.'],
    onSolve: { flags: ['cams'], clues: ['m-tape', 'c-tape-b'], sfx: 'whisper' },
    reveal: 'The sensor catches the light and the tape machine starts by itself. A girl’s voice fills the room:\n“Elias, the walls are humming. Please come down and look. Please.”\n\nThen another voice, recorded much later. Your voice.\n“Stop trying to remember. Your memories are the reason you cannot leave.”\n\nThe voice in the speakers was never someone else’s.',
  },
  {
    id: 'p8', room: 'r3', title: 'The Screens', kind: 'Logic · Switches', type: 'lights',
    prompt: 'Switch every screen on.',
    controls: 'Tapping a screen flips it AND the screens directly above, below, left and right of it.',
    config: { w: 4, h: 4, presses: [1, 6, 9, 14] },
    solution: null,
    wrong: [],
    hints: ['Tapping the same screen twice undoes it. Each screen needs at most one tap.', 'Work row by row: fix the top row by tapping screens in the row under it.', 'Try the four screens in the shape of a step: row 1 col 2, row 2 col 3, row 3 col 2, row 4 col 3.'],
    onSolve: { sfx: 'buzz' },
    reveal: 'All sixteen screens come on. Every one shows the same night, from a different camera: a man in a grey coat crossing the office, standing outside a girl’s door without knocking, sitting in this chair watching these screens, then going down the cellar stairs.\n\nNobody has been watching you. The figure on every camera is the one doing the watching.',
  },
  {
    id: 'p9', room: 'r3', title: 'The Corridor', kind: 'Stealth · Action', type: 'stealth',
    prompt: 'Reach the cellar door without stepping into a camera’s view.',
    controls: 'Move one square at a time (arrow keys, swipe or the pad). After every step, each camera turns a quarter clockwise. The faint arrow shows where it will look next.',
    config: {
      rows: [
        'S..#...',
        '.#...#.',
        '.......',
        '#.#.#.#',
        '.......',
        '.#.#.#.',
        '......E',
      ],
      cameras: [{ x: 3, y: 2, dir: 2 }, { x: 5, y: 4, dir: 3 }],
    },
    solution: null,
    wrong: ['Seen. The camera’s red light holds on you, and you are back at the start.', 'Seen. Watch where it turns next, not where it looks now.'],
    hints: ['Waiting is a move too: the pad’s middle button lets the cameras turn without you moving.', 'Before every step, check the faint arrows: a square is safe if no camera will be looking at it after it turns.', 'One safe route begins: down, down, right, down, down, right…'],
    onSolve: { flags: ['door3'], clues: ['m-route'], sfx: 'door' },
    reveal: 'You reach the cellar door. In its dark glass your reflection wears a grey coat, and when you lift your hand, so does it.\n\nThe speaker by the door clicks on. “Welcome home, Elias.”\n\nThe name fits like the coat did.',
  },

  // ═════════ ROOM 04 — THE BASEMENT
  {
    id: 'p10', room: 'r4', title: 'The Wiring', kind: 'Spatial · Rotation', type: 'pipes',
    prompt: 'Connect the power source to all three bulbs.',
    controls: 'Tap a tile to turn it a quarter. A lit wire is carrying power.',
    config: {
      w: 4, h: 4,
      // solved layout (bit mask N1 E2 S4 W8), rotated by startRot at the beginning
      tiles: [2, 10, 14, 8, 6, 3, 5, 5, 6, 10, 13, 7, 1, 10, 3, 8],
      startRot: [1, 1, 2, 3, 2, 1, 1, 0, 3, 1, 2, 1, 2, 0, 3, 1],
      source: 0, lamps: [3, 12, 15],
    },
    solution: null,
    wrong: [],
    hints: ['Start from the power source and follow the lit wire. Turn only the first dark tile next to it.', 'A straight piece has two positions; a corner has four.', 'Not every tile is part of the circuit — some are just there to confuse you.'],
    onSolve: { flags: ['power'], sfx: 'buzz' },
    reveal: 'The bulbs in the cellar come on one at a time, yellow and weak.\n\nThe wiring is your work. You recognise the shortcuts, the tape where there should be terminals. You did this at night, alone, because you could not afford to be wrong.',
  },
  {
    id: 'p11', room: 'r4', title: 'The Crates', kind: 'Action · Pushing', type: 'push',
    prompt: 'Push every crate onto a marked square.',
    controls: 'Move with the arrow keys, swipe or the pad. You can push a crate, never pull it. Undo is free.',
    config: {
      rows: [
        '#######',
        '#.  . #',
        '# $$  #',
        '#  #  #',
        '# @   #',
        '#######',
      ],
    },
    solution: null,
    wrong: [],
    hints: ['A crate pushed into a corner is stuck forever — use Undo.', 'Get behind a crate before you push it: you need a free square on the far side.', 'Push the left crate straight up first.'],
    onSolve: { clues: ['m-fuse'], flags: ['crates'], sfx: 'success' },
    reveal: 'Under the last crate is a tin of fuses. One of them is larger than the rest: thirty amps.\n\nYou remember it in your coat pocket. You remember the heater socket meant for twenty, and the satisfying click when you pushed it in. It stopped tripping. That was the point. That was the whole point.',
  },
  {
    id: 'p12', room: 'r4', title: 'The Ball Lock', kind: 'Action · Sliding', type: 'ice',
    prompt: 'Roll the steel ball into the hole.',
    controls: 'Tilt with the arrow keys, a swipe or the pad. The ball only stops when it hits a wall.',
    config: {
      rows: [
        '.......',
        '##.....',
        '..#....',
        '..#O..#',
        '..#....',
        '.#.....',
        'S....#.',
      ],
    },
    solution: null,
    wrong: [],
    hints: ['Think about where the ball can STOP. It needs something to stop against next to the hole.', 'Work backwards from the hole: from which squares does a single roll end in it?', 'Right, up, right, down, left, down.'],
    onSolve: { flags: ['door4'], sfx: 'door' },
    reveal: 'The ball drops into the hole with a clack, and a door at the back of the cellar opens.\n\nBehind it is a staircase going up, which shouldn’t be possible. At the top is a room that smells of smoke and birthday candles.',
  },

  // ═════════ ROOM 05 — THE LAST MEMORY
  {
    id: 'p13', room: 'r5', title: 'The Birthday Box', kind: 'Spatial · Gravity', type: 'gravity',
    prompt: 'Turn the box so the candle flame falls into the cake.',
    controls: 'Turn the box left or right (Q / E, arrow keys or the buttons). The flame always falls straight down.',
    config: {
      rows: [
        'S#.##..',
        '.......',
        '....#..',
        '...#...',
        '##..E..',
        '#..#.#.',
        '##.....',
      ],
    },
    solution: null,
    wrong: [],
    hints: ['After every turn the flame falls as far as it can. Count where it will land before you turn.', 'Sometimes turning the same way twice is the only way round a wall.', 'Right, left, then right four times, then left.'],
    onSolve: { flags: ['truth'], sfx: 'whisper' },
    reveal: 'The flame touches the cake and all seventeen candles light at once.\n\nYou signed the inspection and never meant to keep your word. You lied to her about the electrician. You pushed in the thirty. She asked you to come down and look. You walked past her door. At 2:14 the heater circuit failed and the fire started in the wall of her room.\n\nEvery lock in this house was a memory you had locked yourself, and you have just opened the last one. The front door is unlocked now. It always opened from this side.',
  },
];

export const PUZZLES: Record<string, PuzzleDef> = Object.fromEntries(list.map((p) => [p.id, p]));
export const PUZZLE_LIST = list;
