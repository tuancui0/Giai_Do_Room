import type { RoomDef, RoomId } from '../types';
import { CLUES } from './clues';

const ALL_LETTERS = ['c:letter-1', 'c:letter-2', 'c:letter-3', 'c:letter-4'];
const fullLetter = ['letter-1', 'letter-2', 'letter-3', 'letter-4'].map((id) => CLUES[id].text).join('\n\n');

const r1: RoomDef = {
  id: 'r1', index: '01', title: 'The Awakening', subtitle: 'A small bedroom',
  unlock: [], dark: 0.55,
  ambience: { base: 55, hum: 0.05, tick: true, noise: 0.25, footsteps: true },
  enter: [
    { id: 'r1-made', when: ['p:p6'], text: 'Someone has made the bed while you were gone.' },
    { id: 'r1-stars', when: ['p:p9'], text: 'The glow-in-the-dark stars on the ceiling have been rearranged. They spell E-L-I-A-S.' },
  ],
  hotspots: [
    {
      id: 'window', name: 'Boarded window', art: 'window', x: 3, y: 8, w: 14, h: 34,
      states: [
        { when: ['p:p8'], text: 'Between the boards a figure stands in the yard, facing the house. It has your posture. When you blink, the yard is empty.' },
        { when: ['s>=4'], text: 'The grey light between the boards has gone orange at the edges — less like a sunset than a glow from inside the walls.' },
        { text: 'Boarded from the outside. No birds, no wind, no road. Nothing out there makes a sound.' },
      ],
    },
    {
      id: 'clock', name: 'Wall clock', art: 'clock', x: 40, y: 6, w: 11, h: 22,
      states: [
        { when: ['p:p1'], text: 'The hands sit at 2:14 and do not move.' },
        { text: 'A cheap wall clock. Both hands spin backward. Two red marks are scratched into the face.',
          actions: [{ type: 'puzzle', label: 'Stop the hands', puzzle: 'p1' }] },
      ],
    },
    {
      id: 'bed', name: 'Narrow bed', art: 'bed', x: 7, y: 50, w: 34, h: 28,
      states: [
        { when: ['s>=4'], text: 'The sheets are warm, as if someone just got up. The dent in the pillow is small.',
          actions: [{ type: 'effect', id: 'l1', label: 'Feel under the mattress', effect: { clues: ['letter-1'], show: 'letter-1', sfx: 'page' } }] },
        { text: 'A narrow single bed. The dent in the pillow is too small to be yours. The mattress sits a little high on one side.',
          actions: [{ type: 'effect', id: 'l1', label: 'Feel under the mattress', effect: { clues: ['letter-1'], show: 'letter-1', sfx: 'page' } }] },
      ],
    },
    {
      id: 'nightstand', name: 'Nightstand drawer', art: 'drawer', x: 46, y: 60, w: 15, h: 20,
      uses: {
        'brass-key': { id: 'use-drawer', when: ['!f:drawer-open'], effect: { items: ['photo-pieces'], removeItems: ['brass-key'], flags: ['drawer-open'], message: 'The drawer opens. Inside: a photograph cut into nine squares.', sfx: 'open' } },
      },
      states: [
        { when: ['f:drawer-open'], text: 'The drawer is empty now.' },
        { text: 'A small drawer with a tiny brass keyhole. Locked.' },
      ],
    },
    {
      id: 'diary', name: 'Diary', art: 'diary', x: 48, y: 50, w: 7, h: 8,
      states: [{ text: 'A diary with most of its pages torn out. One page is still bound.', actions: [{ type: 'read', label: 'Read the last page', clue: 'diary-last' }] }],
    },
    {
      id: 'phone', name: 'Phone', art: 'phone', x: 56, y: 51, w: 5, h: 7,
      states: [
        { when: ['p:p9'], text: 'No carrier. The thread from the impossible number has grown.', actions: [{ type: 'read', label: 'Read the newest message', clue: 'phone-4' }] },
        { when: ['p:p6'], text: 'No carrier. A new message waits.', actions: [{ type: 'read', label: 'Read the newest message', clue: 'phone-3' }] },
        { when: ['p:p2'], text: 'No carrier. A new message waits.', actions: [{ type: 'read', label: 'Read the newest message', clue: 'phone-2' }] },
        { text: 'No carrier, no battery icon. One message, from a number with too many digits.', actions: [{ type: 'read', label: 'Read the message', clue: 'phone-1' }] },
      ],
    },
    {
      id: 'frame', name: 'Picture frame', art: 'frame', x: 64, y: 24, w: 8, h: 14,
      states: [
        { when: ['p:p2'], text: 'The photograph is whole again: a girl in a paper crown, and a man in a grey coat behind her.' },
        { when: ['i:photo-pieces'], text: 'An empty frame. The nine squares from the drawer would fit inside it.',
          actions: [{ type: 'puzzle', label: 'Put the photograph back together', puzzle: 'p2' }] },
        { text: 'An empty picture frame. Whatever it held has been cut out and taken away.' },
      ],
    },
    {
      id: 'coat', name: 'Coat on a chair', art: 'coat', x: 66, y: 46, w: 12, h: 34,
      states: [
        { when: ['p:p9'], text: 'Your coat. It still smells of smoke.', actions: [{ type: 'read', label: 'Read the tag', clue: 'coat-tag' }] },
        { text: 'A man’s grey wool coat over a child’s chair. Far too large for this room.', actions: [{ type: 'read', label: 'Check the lining', clue: 'coat-tag' }] },
      ],
    },
    {
      id: 'door1', name: 'Steel door', art: 'door', x: 84, y: 14, w: 13, h: 68,
      uses: {
        'door-dial': { id: 'use-dial', when: ['!f:dial-fitted'], effect: { flags: ['dial-fitted'], removeItems: ['door-dial'], message: 'The brass ring fits the empty socket. Three rings now turn on the door.', sfx: 'open' } },
      },
      states: [
        { when: ['p:p3'], text: 'The steel door stands open onto a dark hallway.', actions: [{ type: 'goto', label: 'Go into the hallway', room: 'r2' }] },
        { when: ['f:dial-fitted'], text: 'Three brass rings on the door, each engraved with part of a keyhole.', actions: [{ type: 'puzzle', label: 'Turn the rings', puzzle: 'p3' }] },
        { text: 'The only door. Steel, bolted from outside. Where the handle should be there is a round socket with one ring missing.' },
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
      id: 'board', name: 'Corkboard', art: 'board', x: 62, y: 8, w: 20, h: 30,
      states: [
        { when: ['p:p4'], text: 'The red threads draw an eye, looking down at the desk — but only from where you stood.' },
        { text: 'A corkboard criss-crossed with red thread, pinned at different depths. It looks like a mess. Maybe it isn’t, from the right spot.',
          actions: [{ type: 'puzzle', label: 'Find the right spot', puzzle: 'p4' }] },
      ],
    },
    {
      id: 'desk', name: 'Desk', art: 'desk', x: 28, y: 54, w: 34, h: 26,
      states: [
        { when: ['p:p5'], text: 'The floor plan lies whole on the desk.', actions: [{ type: 'read', label: 'Read the receipt', clue: 'c-receipt' }, { type: 'read', label: 'Look under the blotter', clue: 'c-wallet' }] },
        { when: ['i:plan-pieces'], text: 'A heavy desk. There is room to lay out the pieces of the plan.',
          actions: [{ type: 'puzzle', label: 'Assemble the floor plan', puzzle: 'p5' }, { type: 'read', label: 'Read the receipt', clue: 'c-receipt' }, { type: 'read', label: 'Look under the blotter', clue: 'c-wallet' }] },
        { text: 'A heavy desk buried in bills. Its drawer is stuck shut.', actions: [{ type: 'read', label: 'Read the receipt', clue: 'c-receipt' }, { type: 'read', label: 'Look under the blotter', clue: 'c-wallet' }] },
      ],
    },
    {
      id: 'lamp', name: 'Desk lamp', art: 'lamp', x: 46, y: 28, w: 6, h: 18,
      states: [{ text: 'A desk lamp that flickers on its own rhythm. The felt under its base is lumpy.',
        actions: [{ type: 'effect', id: 'l2', label: 'Tip the lamp', effect: { clues: ['letter-2'], show: 'letter-2', sfx: 'page' } }] }],
    },
    {
      id: 'safe', name: 'Hidden safe', art: 'safe', x: 66, y: 42, w: 12, h: 18, when: ['p:p5'],
      states: [
        { when: ['p:p6'], text: 'The safe stands open and empty.' },
        { text: 'Behind the corkboard, exactly where the plan said: a safe. On its door, a bent-wire sculpture in the lamp’s light, and a key-shaped outline painted on the wall.',
          actions: [{ type: 'puzzle', label: 'Turn the sculpture', puzzle: 'p6' }] },
      ],
    },
    {
      id: 'door2', name: 'Door marked OBS.', art: 'door', x: 86, y: 14, w: 12, h: 68,
      uses: {
        'observation-key': { id: 'use-obs', when: ['!f:door2'], effect: { flags: ['door2'], removeItems: ['observation-key'], message: 'The key turns heavily. Blue light from the screens spills out.', sfx: 'door' } },
      },
      states: [
        { when: ['f:door2'], text: 'The observation room door stands open.', actions: [{ type: 'goto', label: 'Enter the observation room', room: 'r3' }] },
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
    { id: 'r3-late', when: ['p:p12'], text: 'All the monitors now show the same feed: the girl’s room, and a small figure sitting on the bed, waiting.' },
  ],
  hotspots: [
    {
      id: 'back3', name: 'Office', art: 'door', x: 2, y: 14, w: 10, h: 68,
      states: [{ text: 'Back toward the office.', actions: [{ type: 'goto', label: 'Return to the office', room: 'r2' }] }],
    },
    {
      id: 'cameras', name: 'Light sensor', art: 'camera', x: 70, y: 4, w: 16, h: 14,
      states: [
        { when: ['p:p7'], text: 'The red sensor glows, fed by the beam.' },
        { text: 'A lamp, a row of tilting mirrors and a red sensor. Everything in this room is dead until the light reaches the sensor.',
          actions: [{ type: 'puzzle', label: 'Aim the mirrors', puzzle: 'p7' }] },
      ],
    },
    {
      id: 'monitors', name: 'Monitor wall', art: 'monitors', x: 20, y: 8, w: 46, h: 32,
      states: [
        { when: ['p:p8'], text: 'Sixteen screens, one night, a man in a grey coat.' },
        { when: ['p:p7'], text: 'A wall of sixteen small screens, some on, some off. They are wired together in a strange way.',
          actions: [{ type: 'puzzle', label: 'Switch the screens on', puzzle: 'p8' }] },
        { text: 'A wall of dead screens. Your reflection in each one is slightly different.' },
      ],
    },
    {
      id: 'reel', name: 'Tape recorder', art: 'reel', x: 6, y: 54, w: 20, h: 26,
      states: [
        { when: ['p:p7'], text: 'The tape has run out. The reel keeps turning anyway.', actions: [{ type: 'read', label: 'Play side B again', clue: 'c-tape-b' }] },
        { text: 'A reel-to-reel recorder with a tape already threaded. It has no power.' },
      ],
    },
    {
      id: 'mixer', name: 'Mixing desk', art: 'mixer', x: 30, y: 60, w: 18, h: 14,
      states: [{ text: 'A small mixing desk. One faceplate hangs by a single screw; something pale shows in the gap.',
        actions: [{ type: 'effect', id: 'l3', label: 'Pry the faceplate', effect: { clues: ['letter-3'], show: 'letter-3', sfx: 'page' } }] }],
    },
    {
      id: 'glass', name: 'One-way glass', art: 'mirror', x: 73, y: 26, w: 11, h: 34,
      states: [
        { when: ['p:p9'], text: 'Just your reflection, on time now.' },
        { when: ['p:p7'], text: 'In the dark glass your reflection wears a grey coat. You are not wearing a coat.', actions: [{ type: 'read', label: 'Keep looking', clue: 'c-reflection' }] },
        { text: 'A sheet of one-way glass. Your reflection arrives a fraction of a second after you move.' },
      ],
    },
    {
      id: 'door3', name: 'Camera corridor', art: 'door', x: 87, y: 14, w: 11, h: 68,
      states: [
        { when: ['p:p9'], text: 'The cellar door at the end of the corridor is open. Cold air comes up the stairs.', actions: [{ type: 'goto', label: 'Go down to the cellar', room: 'r4' }] },
        { when: ['p:p8'], text: 'A corridor to the cellar door, watched by two turning cameras.', actions: [{ type: 'puzzle', label: 'Sneak down the corridor', puzzle: 'p9' }] },
        { text: 'A dark corridor. You cannot see where it goes without the screens.' },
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
      states: [{ text: 'Eleven steps back up.', actions: [{ type: 'goto', label: 'Climb back up', room: 'r3' }] }],
    },
    {
      id: 'panel', name: 'Wiring panel', art: 'panel', x: 30, y: 20, w: 18, h: 40,
      states: [
        { when: ['p:p10'], text: 'The panel hums steadily, like something asleep.' },
        { text: 'An open panel of square wiring tiles, each one twisted the wrong way. Three dead bulbs hang from it.', actions: [{ type: 'puzzle', label: 'Turn the wiring tiles', puzzle: 'p10' }] },
      ],
    },
    {
      id: 'crates', name: 'Crates', art: 'crates', x: 54, y: 46, w: 16, h: 30,
      states: [
        { when: ['p:p11'], text: 'The crates sit on their marks. The tin of fuses lies open.' },
        { when: ['p:p10'], text: 'Heavy crates, and marks painted on the floor where they belong.', actions: [{ type: 'puzzle', label: 'Push the crates', puzzle: 'p11' }] },
        { text: 'Shapes in the dark. Too dark to move anything safely.' },
      ],
    },
    {
      id: 'heater', name: 'Wall heater', art: 'heater', x: 10, y: 56, w: 18, h: 26,
      states: [
        { when: ['f:power'], text: 'A wall heater, blackened. The scorch climbs the wall in a tall shape and goes up through the ceiling — toward her room.',
          actions: [{ type: 'effect', id: 'l4', label: 'Reach behind the heater', effect: { clues: ['letter-4'], show: 'letter-4', sfx: 'page' } }] },
        { text: 'Something large and metal against the wall. In this dark you would rather not reach behind it.' },
      ],
    },
    {
      id: 'balllock', name: 'Ball lock', art: 'maze', x: 74, y: 22, w: 14, h: 30,
      states: [
        { when: ['p:p12'], text: 'The steel ball sits in its hole. The lock is open.' },
        { when: ['p:p11'], text: 'A lock with a steel ball rolling in a flat tray. Tilt it until the ball drops into the hole.', actions: [{ type: 'puzzle', label: 'Tilt the ball lock', puzzle: 'p12' }] },
        { text: 'A lock on the back wall. Crates are piled in front of it.' },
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
        { text: 'In the mirror this room is burnt black. When you look away from the mirror, it is whole again.' },
      ],
    },
    {
      id: 'clock5', name: 'The clock', art: 'clock', x: 44, y: 6, w: 11, h: 20,
      states: [{ text: 'The same clock from her room, at 2:14. It isn’t ticking at all.' }],
    },
    {
      id: 'table', name: 'Birthday box', art: 'table', x: 26, y: 50, w: 44, h: 28,
      states: [
        { when: ['p:p13'], text: 'Seventeen candles, all lit.' },
        { text: 'A cake with seventeen unlit candles, inside a glass box. A single flame flickers in the corner of the box.',
          actions: [{ type: 'puzzle', label: 'Turn the box', puzzle: 'p13' }] },
      ],
    },
    {
      id: 'envelope', name: 'Envelope', art: 'letter', x: 72, y: 54, w: 9, h: 9,
      states: [
        { when: ALL_LETTERS, text: `All four pieces fit. Nora’s letter, whole:\n\n${fullLetter}` },
        { text: 'An envelope addressed to “E.” It is empty. The letter was torn into four pieces and hidden — one in each room you passed through.' },
      ],
    },
    {
      id: 'door5', name: 'Front door', art: 'door', x: 84, y: 12, w: 13, h: 70,
      states: [
        { when: ['p:p13'], text: 'The front door. Real daylight under it, and the sound of a road.', actions: [{ type: 'decision', label: 'Stand at the door' }] },
        { text: 'The front door. It doesn’t move. The box on the table is waiting.' },
      ],
    },
  ],
};

export const ROOMS: Record<RoomId, RoomDef> = { r1, r2, r3, r4, r5 };
export const ROOM_ORDER: RoomId[] = ['r1', 'r2', 'r3', 'r4', 'r5'];
