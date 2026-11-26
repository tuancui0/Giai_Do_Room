import type { RoomDef, RoomId } from '../types';
import { CLUES } from './clues';

const ALL_LETTERS = ['c:letter-1', 'c:letter-2', 'c:letter-3', 'c:letter-4'];
const fullLetter = ['letter-1', 'letter-2', 'letter-3', 'letter-4'].map((id) => CLUES[id].text).join('\n\n');

const r1: RoomDef = {
  id: 'r1', index: '01', title: 'The Awakening', subtitle: 'A small bedroom',
  unlock: [], dark: 0.55,
  ambience: { base: 55, hum: 0.05, tick: true, noise: 0.25, footsteps: true },
  enter: [
    { id: 'r1-made', when: ['p:p5'], text: 'Someone has made the bed while you were gone.' },
    { id: 'r1-stars', when: ['p:p9'], text: 'The glow-in-the-dark stars on the ceiling have been rearranged. They spell E-L-I-A-S.' },
  ],
  hotspots: [
    {
      id: 'window', name: 'Boarded window', art: 'window', x: 3, y: 8, w: 14, h: 34,
      states: [
        { when: ['p:p8'], text: 'Between the boards a figure stands in the yard, facing the house. It has your posture. When you blink, the yard is empty.' },
        { when: ['s>=4'], text: 'The grey light between the boards has gone orange at the edges — less like a sunset than a glow from inside the walls.' },
        { text: 'Boarded from the outside. Thin grey light leaks through the gaps. No birds, no wind, no road. Nothing out there makes a sound.' },
      ],
    },
    {
      id: 'clock', name: 'Wall clock', art: 'clock', x: 40, y: 6, w: 11, h: 22,
      states: [
        { when: ['p:p1'], text: 'The hands sit at 2:14 and do not move. The ticking you can still hear is coming from somewhere else in the house.' },
        { text: 'A cheap plastic wall clock. The hands sweep backward, steadily, as if unwinding something. Words are scratched into the bezel.',
          actions: [{ type: 'puzzle', label: 'Take hold of the hands', puzzle: 'p1' }] },
      ],
    },
    {
      id: 'bed', name: 'Narrow bed', art: 'bed', x: 7, y: 50, w: 34, h: 28,
      states: [
        { when: ['p:p9'], text: 'The sheets are smooth and grey with dust. Nobody has slept here in a very long time — certainly not you, last night.',
          actions: [{ type: 'effect', id: 'l1', label: 'Feel under the mattress', effect: { clues: ['letter-1'], show: 'letter-1', sfx: 'page' } }] },
        { when: ['s>=4'], text: 'The sheets are warm, as if someone just got up. The dent in the pillow is small.',
          actions: [{ type: 'effect', id: 'l1', label: 'Feel under the mattress', effect: { clues: ['letter-1'], show: 'letter-1', sfx: 'page' } }] },
        { text: 'A narrow single bed. The dent in the pillow is too small to be yours. The mattress sits a little high on one side.',
          actions: [{ type: 'effect', id: 'l1', label: 'Feel under the mattress', effect: { clues: ['letter-1'], show: 'letter-1', sfx: 'page' } }] },
      ],
    },
    {
      id: 'nightstand', name: 'Nightstand drawer', art: 'drawer', x: 46, y: 60, w: 15, h: 20,
      uses: {
        'brass-key': { id: 'use-drawer', when: ['!f:drawer-open'], effect: { items: ['pages'], clues: ['d1', 'd2', 'd3', 'd4', 'd5'], removeItems: ['brass-key'], flags: ['drawer-open'], message: 'The drawer opens. Five torn pages, folded together.', sfx: 'open' } },
      },
      states: [
        { when: ['f:drawer-open'], text: 'The drawer is empty except for a ring in the dust where something round once sat.' },
        { text: 'A nightstand with one small drawer. Locked. The keyhole is tiny and brass-rimmed.' },
      ],
    },
    {
      id: 'diary', name: 'Diary', art: 'diary', x: 48, y: 50, w: 7, h: 8,
      states: [
        { when: ['p:p2'], text: 'The diary is whole again. The inside cover says “N.” in round handwriting. The pages are dated in her way: day first.',
          actions: [{ type: 'read', label: 'Read the reconstruction', clue: 'diary-date' }, { type: 'read', label: 'Read the last page', clue: 'diary-last' }] },
        { when: ['i:pages'], text: 'The torn stubs inside the cover match the pages you are holding.',
          actions: [{ type: 'puzzle', label: 'Put the pages back', puzzle: 'p2' }, { type: 'read', label: 'Read the last page', clue: 'diary-last' }] },
        { text: 'A diary with a cloth cover. Most of its pages have been torn out. Only the last page is still bound.',
          actions: [{ type: 'read', label: 'Read the last page', clue: 'diary-last' }] },
      ],
    },
    {
      id: 'phone', name: 'Phone', art: 'phone', x: 56, y: 51, w: 5, h: 7,
      states: [
        { when: ['p:p9'], text: 'No carrier. No battery icon. The thread from the impossible number has grown.', actions: [{ type: 'read', label: 'Read the newest message', clue: 'phone-4' }] },
        { when: ['p:p5'], text: 'No carrier. No battery icon. A new message waits.', actions: [{ type: 'read', label: 'Read the newest message', clue: 'phone-3' }] },
        { when: ['p:p2'], text: 'No carrier. No battery icon. A new message waits.', actions: [{ type: 'read', label: 'Read the newest message', clue: 'phone-2' }] },
        { text: 'No carrier, no battery icon, no clock. One message thread, from a number with too many digits.', actions: [{ type: 'read', label: 'Read the message', clue: 'phone-1' }] },
      ],
    },
    {
      id: 'frame', name: 'Picture frame', art: 'frame', x: 64, y: 24, w: 8, h: 14,
      states: [
        { when: ['f:frame-turned'], text: 'The frame hangs the right way round now. Behind the glass, where the right half of the photograph should be, there is only cardboard.' },
        { text: 'A picture frame hung facing the wall.',
          actions: [{ type: 'effect', id: 'frame', label: 'Turn it around', effect: { items: ['photo-a'], flags: ['frame-turned'], message: 'Half a photograph slides out: a girl in a paper crown.', sfx: 'pickup' } }] },
      ],
    },
    {
      id: 'coat', name: 'Coat on a chair', art: 'coat', x: 66, y: 46, w: 12, h: 34,
      states: [
        { when: ['p:p9'], text: 'Your coat. It still smells of smoke. You left it on her chair the night after, and never took it back.',
          actions: [{ type: 'read', label: 'Read the tag', clue: 'coat-tag' }] },
        { text: 'A man’s grey wool coat hangs over a child’s chair. It is far too large for this room.',
          actions: [{ type: 'read', label: 'Check the lining', clue: 'coat-tag' }] },
      ],
    },
    {
      id: 'door1', name: 'Steel door', art: 'door', x: 84, y: 14, w: 13, h: 68,
      states: [
        { when: ['p:p3'], text: 'The steel door stands open onto a dark hallway.',
          actions: [{ type: 'goto', label: 'Go into the hallway', room: 'r2' }] },
        { text: 'The only door. Steel, newer than the room, bolted from the outside. A four-digit keypad, its diode dark.',
          actions: [{ type: 'puzzle', label: 'Use the keypad', puzzle: 'p3' }] },
      ],
    },
  ],
};

const r2: RoomDef = {
  id: 'r2', index: '02', title: 'The Forgotten Office', subtitle: 'Paper, and what was signed',
  unlock: ['f:door1'], dark: 0.5,
  ambience: { base: 49, hum: 0.12, tick: false, noise: 0.3, footsteps: true },
  enter: [
    { id: 'r2-first', text: 'Paper everywhere. Someone searched this room for something, or hid it here.' },
    { id: 'r2-chairs', when: ['p:p8'], text: 'Every chair in the office has been turned to face the door.' },
  ],
  hotspots: [
    {
      id: 'back2', name: 'Hallway', art: 'door', x: 2, y: 14, w: 10, h: 68,
      states: [{ text: 'The hallway back to the girl’s room.', actions: [{ type: 'goto', label: 'Back to the bedroom', room: 'r1' }] }],
    },
    {
      id: 'cabinet', name: 'Filing cabinet', art: 'cabinet', x: 14, y: 30, w: 13, h: 50,
      states: [
        { when: ['p:p4'], text: 'The top drawer hangs open. The inspection report and the electrician’s letter are in the folder now.',
          actions: [{ type: 'read', label: 'Re-read the inspection report', clue: 'c-inspect' }, { type: 'read', label: 'Re-read the electrician’s letter', clue: 'c-elec' }] },
        { text: 'A grey filing cabinet. The top drawer has a combination lock: five lettered dials.',
          actions: [{ type: 'puzzle', label: 'Turn the letter dials', puzzle: 'p4' }] },
      ],
    },
    {
      id: 'lamp', name: 'Desk lamp', art: 'lamp', x: 46, y: 28, w: 6, h: 18,
      states: [{ text: 'A desk lamp that flickers on its own rhythm. The felt under its base is lumpy, as if something is folded underneath.',
        actions: [{ type: 'effect', id: 'l2', label: 'Tip the lamp', effect: { clues: ['letter-2'], show: 'letter-2', sfx: 'page' } }] }],
    },
    {
      id: 'desk', name: 'Desk', art: 'desk', x: 28, y: 54, w: 34, h: 26,
      states: [
        { when: ['p:p5'], text: 'The papers lie in two piles: what you were told, and what happened.',
          actions: [{ type: 'read', label: 'Read the receipt', clue: 'c-receipt' }, { type: 'read', label: 'Look in the wallet', clue: 'c-wallet' }] },
        { when: ['p:p4'], text: 'Paper everywhere. With the cabinet’s documents in hand, some of these papers stop agreeing with each other.',
          actions: [{ type: 'puzzle', label: 'Lay out the statements', puzzle: 'p5' }, { type: 'read', label: 'Read the receipt', clue: 'c-receipt' }, { type: 'read', label: 'Lift the blotter', clue: 'c-wallet' }] },
        { text: 'A heavy desk buried in bills. A hardware receipt sits on top. The leather blotter is slightly raised at one corner.',
          actions: [{ type: 'read', label: 'Read the receipt', clue: 'c-receipt' }, { type: 'read', label: 'Lift the blotter', clue: 'c-wallet' }] },
      ],
    },
    {
      id: 'cipher', name: 'Coded letter', art: 'letter', x: 33, y: 46, w: 9, h: 8,
      states: [
        { when: ['p:p4'], text: 'The coded letter. You can read it without the key now — your eyes do the shifting on their own.', actions: [{ type: 'read', label: 'Read the letter', clue: 'c-cipher' }] },
        { text: 'A letter typed in a block of nonsense, with one plain sentence at the top.',
          actions: [{ type: 'read', label: 'Read the letter', clue: 'c-cipher' }, { type: 'puzzle', label: 'Work out the cipher', puzzle: 'p4' }] },
      ],
    },
    {
      id: 'board', name: 'Corkboard', art: 'board', x: 62, y: 8, w: 20, h: 30,
      states: [
        { when: ['p:p5'], text: 'You pulled the cards off. Behind the corkboard, the plaster is hollow around a small steel door.', actions: [{ type: 'read', label: 'Read the stair-game card', clue: 'c-notes' }] },
        { text: 'A corkboard of index cards and photographs. In every photograph, one face has been cut out with scissors.',
          actions: [{ type: 'read', label: 'Read the cards', clue: 'c-notes' }] },
      ],
    },
    {
      id: 'safe', name: 'Wall safe', art: 'safe', x: 66, y: 42, w: 12, h: 18, when: ['p:p5'],
      states: [
        { when: ['p:p6'], text: 'The safe stands open and empty. Its door has a child’s sticker on the inside: a gold star.' },
        { text: 'A small wall safe with a four-digit dial. Scratched beside it in a girl’s handwriting: “you never got to the end.”',
          actions: [{ type: 'puzzle', label: 'Turn the dial', puzzle: 'p6' }] },
      ],
    },
    {
      id: 'door2', name: 'Door marked OBS.', art: 'door', x: 86, y: 14, w: 12, h: 68,
      uses: {
        'observation-key': { id: 'use-obs', when: ['!f:door2'], effect: { flags: ['door2'], removeItems: ['observation-key'], message: 'The key turns heavily. Blue light from the screens spills out.', sfx: 'door' } },
      },
      states: [
        { when: ['f:door2'], text: 'The observation room door stands open. The screens hum.', actions: [{ type: 'goto', label: 'Enter the observation room', room: 'r3' }] },
        { text: 'A narrow door stencilled OBS. Locked. The keyhole is long and old-fashioned.' },
      ],
    },
  ],
};

const r3: RoomDef = {
  id: 'r3', index: '03', title: 'The Observation Room', subtitle: 'Who watches the watcher',
  unlock: ['f:door2'], dark: 0.45,
  ambience: { base: 61, hum: 0.3, tick: false, noise: 0.35, footsteps: false },
  enter: [
    { id: 'r3-first', text: 'Someone sat in this chair for a very long time.' },
    { id: 'r3-late', when: ['p:p12'], text: 'All four monitors now show the same feed: the girl’s room, and a small figure sitting on the bed, waiting.' },
  ],
  hotspots: [
    {
      id: 'back3', name: 'Office', art: 'door', x: 2, y: 14, w: 10, h: 68,
      states: [{ text: 'Back toward the office.', actions: [{ type: 'goto', label: 'Return to the office', room: 'r2' }] }],
    },
    {
      id: 'monitors', name: 'Monitor wall', art: 'monitors', x: 20, y: 8, w: 46, h: 32,
      states: [
        { when: ['p:p8'], text: 'Four feeds: corridor, office, this room, the stairs. Empty now. In CAM 3’s feed, the chair beside you is slowly turning.', actions: [{ type: 'read', label: 'Note the timestamps', clue: 'c-feeds' }] },
        { when: ['f:cams'], text: 'Four live monitors. Each shows a room in the house on the night of 14 October, frozen on a man in a grey coat. The terminal below wants a route code.',
          actions: [{ type: 'puzzle', label: 'Study the feeds', puzzle: 'p8' }] },
        { text: 'Four monitors, dark. Your reflection in each one is slightly different: a little older, a little more tired. They seem to be waiting for the tape machine.' },
      ],
    },
    {
      id: 'cameras', name: 'Camera bracket', art: 'camera', x: 70, y: 4, w: 16, h: 14,
      states: [{ text: 'Four small cameras on a bracket, all pointed at the monitors, as if the house is watching itself watch.',
        actions: [{ type: 'read', label: 'Look closely at the housings', clue: 'c-cam-symbols' }] }],
    },
    {
      id: 'reel', name: 'Tape recorder', art: 'reel', x: 6, y: 54, w: 20, h: 26,
      states: [
        { when: ['p:p7'], text: 'The tape has run out. The take-up reel keeps turning anyway, slowly, with nothing on it.',
          actions: [{ type: 'read', label: 'Play side B again', clue: 'c-tape-b' }] },
        { when: ['i:tape'], text: 'A reel-to-reel recorder. The empty spindles are exactly the size of the reel you are carrying.',
          actions: [{ type: 'puzzle', label: 'Thread the tape, play side A', puzzle: 'p7' }] },
        { text: 'A reel-to-reel recorder. No tape loaded. A label on the lid: “E.’s machine — DO NOT TOUCH (N., this means you)”.' },
      ],
    },
    {
      id: 'mixer', name: 'Mixing desk', art: 'mixer', x: 30, y: 60, w: 18, h: 14,
      states: [{ text: 'A small mixing desk. One faceplate is held on with a single screw, and something pale shows in the gap.',
        actions: [{ type: 'effect', id: 'l3', label: 'Pry the faceplate', effect: { clues: ['letter-3'], show: 'letter-3', sfx: 'page' } }] }],
    },
    {
      id: 'terminal', name: 'Terminal', art: 'terminal', x: 52, y: 52, w: 18, h: 26,
      states: [
        { when: ['p:p9'], text: 'IDENTITY CONFIRMED: ELIAS WARD. WELCOME HOME.' },
        { when: ['p:p8'], text: 'The cursor blinks under a single line: IDENTIFY THE FIGURE ON CAM 4.', actions: [{ type: 'puzzle', label: 'Answer the terminal', puzzle: 'p9' }] },
        { when: ['f:cams'], text: 'ROUTE CODE: _ _ _ _', actions: [{ type: 'puzzle', label: 'Enter the route', puzzle: 'p8' }] },
        { text: 'A terminal. The power light is on but the screen is black. The cable runs back toward the tape machine.' },
      ],
    },
    {
      id: 'glass', name: 'One-way glass', art: 'mirror', x: 73, y: 26, w: 11, h: 34,
      states: [
        { when: ['p:p9'], text: 'Just your reflection, on time now. You look older than you expected.' },
        { when: ['p:p7'], text: 'In the dark glass your reflection wears a grey coat. You are not wearing a coat.', actions: [{ type: 'read', label: 'Keep looking', clue: 'c-reflection' }] },
        { text: 'A sheet of one-way glass. Your reflection arrives a fraction of a second after you move.' },
      ],
    },
    {
      id: 'door3', name: 'Cellar door', art: 'door', x: 87, y: 14, w: 11, h: 68,
      states: [
        { when: ['p:p9'], text: 'The cellar door is open. Cold air and an old smell of smoke come up the stairs.', actions: [{ type: 'goto', label: 'Go down to the cellar', room: 'r4' }] },
        { text: 'A heavy cellar door. No handle on this side, only a speaker grille. It is locked from somewhere you can’t reach.' },
      ],
    },
  ],
};

const r4: RoomDef = {
  id: 'r4', index: '04', title: 'The Basement', subtitle: 'Where it started',
  unlock: ['f:door3'], dark: (s) => (s.flags.power ? 0.4 : 0.82),
  ambience: { base: 41, hum: 0.55, tick: false, noise: 0.4, footsteps: true },
  enter: [
    { id: 'r4-first', text: 'Dark. The air tastes of old smoke.' },
    { id: 'r4-heat', when: ['p:p11'], text: 'The heater is warm now, though nothing has switched it on.' },
  ],
  hotspots: [
    {
      id: 'stairs', name: 'Cellar stairs', art: 'stairs', x: 2, y: 6, w: 12, h: 74,
      states: [{ text: 'The stairs back up to the observation room.',
        actions: [{ type: 'read', label: 'Count the steps', clue: 'c-stairs' }, { type: 'goto', label: 'Climb back up', room: 'r3' }] }],
    },
    {
      id: 'plaque', name: 'Brass plaque', art: 'plaque', x: 30, y: 6, w: 18, h: 10,
      states: [{ text: 'A brass plaque screwed above the breaker panel, engraved with six rules.', actions: [{ type: 'read', label: 'Read the rules', clue: 'c-rules' }] }],
    },
    {
      id: 'panel', name: 'Breaker panel', art: 'panel', x: 30, y: 20, w: 18, h: 40,
      states: [
        { when: ['p:p10'], text: 'Breakers 2, 4 and 5 are raised. The panel hums steadily, like something asleep.' },
        { text: 'A breaker panel with six switches, all down. Newer than the house, and badly installed — wire nuts and tape where there should be terminals.',
          actions: [{ type: 'puzzle', label: 'Work the breakers', puzzle: 'p10' }] },
      ],
    },
    {
      id: 'fusebox', name: 'Fuse board', art: 'fusebox', x: 54, y: 24, w: 14, h: 30,
      states: [
        { when: ['p:p11'], text: 'Four fuses seated. In the tin on the shelf, the thirty-amp fuse lies alone.' },
        { when: ['p:p10'], text: 'A fuse board with four empty sockets: HALL, BEDROOM, KITCHEN, HEATER. A tin of ceramic fuses sits on the shelf beside it.',
          actions: [{ type: 'puzzle', label: 'Fit the fuses', puzzle: 'p11' }] },
        { text: 'A fuse board. Too dark to read the labels, and it is dead until the panel beside it has power.' },
      ],
    },
    {
      id: 'heater', name: 'Wall heater', art: 'heater', x: 10, y: 56, w: 18, h: 26,
      states: [
        { when: ['f:power'], text: 'A wall heater, blackened. Above it, the scorch climbs the wall in a tall, narrow shape and goes up through the ceiling — toward the room above. Her room.',
          actions: [{ type: 'effect', id: 'l4', label: 'Reach behind the heater', effect: { clues: ['letter-4'], show: 'letter-4', sfx: 'page' } }] },
        { text: 'Something large and metal against the wall. In this dark you would rather not reach behind it.' },
      ],
    },
    {
      id: 'levers', name: 'Four levers', art: 'levers', x: 72, y: 22, w: 14, h: 36,
      states: [
        { when: ['p:p12'], text: 'All four levers are down. At the back of the cellar a door stands open on a staircase that should not exist.' },
        { when: ['p:p11'], text: 'Four levers, each marked with a scratched symbol: ◯ ✕ △ □. A plaque above them: WALK IT AGAIN.',
          actions: [{ type: 'puzzle', label: 'Pull the levers', puzzle: 'p12' }] },
        { text: 'Four levers, marked with scratched symbols. They won’t move. The circuit behind them is dead.' },
      ],
    },
    {
      id: 'door4', name: 'Hidden door', art: 'door', x: 89, y: 12, w: 10, h: 70, when: ['p:p12'],
      states: [{ text: 'A staircase going up, impossibly. It smells of smoke and birthday candles.', actions: [{ type: 'goto', label: 'Climb toward the candles', room: 'r5' }] }],
    },
  ],
};

const r5: RoomDef = {
  id: 'r5', index: '05', title: 'The Last Memory', subtitle: 'Her birthday',
  unlock: ['f:door4'], dark: 0.4,
  ambience: { base: 65, hum: 0, tick: true, noise: 0.15, footsteps: false },
  enter: [{ id: 'r5-first', text: '“Happy birthday,” says nobody, very softly.' }],
  hotspots: [
    {
      id: 'mirror5', name: 'Mirror', art: 'mirror', x: 6, y: 14, w: 14, h: 44,
      states: [
        { when: ['p:p13'], text: 'Behind your shoulder in the mirror, a girl in a paper crown. When you turn round there is nobody. When you look back, she is smiling.' },
        { text: 'In the mirror this room is burnt black — the table, the walls, the ceiling. When you look away from the mirror, it’s all whole again.' },
      ],
    },
    {
      id: 'clock5', name: 'The clock', art: 'clock', x: 44, y: 6, w: 11, h: 20,
      states: [{ text: 'The same cheap clock from her room, at 2:14. It isn’t ticking backward any more. It isn’t ticking at all.' }],
    },
    {
      id: 'table', name: 'Birthday table', art: 'table', x: 26, y: 50, w: 44, h: 28,
      states: [
        { when: ['p:p13'], text: 'The six memories lie face up in order between the plates, like evidence. Like a confession.' },
        { text: 'A long table set for a birthday: paper plates, a cake with seventeen candles, unlit. Six cards lie face down between the plates.',
          actions: [{ type: 'puzzle', label: 'Turn over the cards', puzzle: 'p13' }] },
      ],
    },
    {
      id: 'envelope', name: 'Envelope', art: 'letter', x: 72, y: 54, w: 9, h: 9,
      states: [
        { when: ALL_LETTERS, text: `All four pieces fit. Nora’s letter, whole:\n\n${fullLetter}` },
        { text: 'An envelope addressed to “E.” in round handwriting. It is empty. The letter was torn up, and the pieces are hidden somewhere in the house — one in each room you passed through.' },
      ],
    },
    {
      id: 'door5', name: 'Front door', art: 'door', x: 84, y: 12, w: 13, h: 70,
      states: [
        { when: ['p:p13'], text: 'The front door. Real daylight under it, and the sound of a road.',
          actions: [{ type: 'decision', label: 'Stand at the door' }] },
        { text: 'The front door. It doesn’t move. The table behind you is waiting.' },
      ],
    },
  ],
};

export const ROOMS: Record<RoomId, RoomDef> = { r1, r2, r3, r4, r5 };
export const ROOM_ORDER: RoomId[] = ['r1', 'r2', 'r3', 'r4', 'r5'];
