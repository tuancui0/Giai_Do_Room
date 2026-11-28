import type { EndingId } from '../types';

export const INTRO_LINES: string[] = [
  'You wake up on a bed that is too small for you.',
  'You do not remember lying down. You do not remember your name.',
  'On the wall, a clock is running backward.',
  'On the nightstand, a diary with its pages torn out, and a phone receiving messages from a number that does not exist.',
  'The only door is locked.',
  'Then a voice, from a speaker you cannot find:',
  '“Your memories are the reason you cannot leave.”',
];

export interface EndingDef { id: EndingId; title: string; tag: string; body: string[] }
export const ENDINGS: Record<EndingId, EndingDef> = {
  denial: {
    id: 'denial', title: 'The Silent Room', tag: 'ENDING I — DENIAL',
    body: [
      'You take the clock off the wall and wind the hands back. Past 2:14. Past the 13th, the 12th, the storm.',
      'The memories go quietly, one at a time, like guests leaving a party early.',
      'The voice in the speakers is kind about it. It is your voice. It always was.',
      '“Your memories are the reason you cannot leave,” it says. “So don’t.”',
      'You wake up on a bed that is too small for you. On the wall, a clock is running backward.',
    ],
  },
  acceptance: {
    id: 'acceptance', title: 'Daylight', tag: 'ENDING II — ACCEPTANCE',
    body: [
      'You open the door.',
      'There is no house behind you. There is a hospital room, a window with a real sky in it, and a nurse who drops a tray when you say your own name out loud.',
      'You have been here a long time. They tell you it was an accident. You tell them it wasn’t, not exactly, and they let you say it.',
      'You remember everything: the form, the lie, the fuse, her voice on the tape, the door you didn’t knock on.',
      'It does not get lighter. You just get stronger at carrying it.',
      'Somewhere in a house that no longer exists, a clock reads 2:14, and stays there.',
    ],
  },
  release: {
    id: 'release', title: 'Every Room You Remember Kindly', tag: 'ENDING III — RELEASE',
    body: [
      'You read her letter one more time, standing at the door. Then you light the seventeen candles.',
      '“You weren’t careless,” she wrote. “You were tired, and proud, and trying to keep us from losing the house.”',
      'It is not forgiveness from her. She cannot give you that any more. It is permission to give it to yourself.',
      'You open the door. Daylight. A hospital window. Your own name, said out loud for the first time in months.',
      'In the weeks after, you sleep without the voice. When you think of the house, you think of a girl in a paper crown, leaning over a cake —',
      '— and this time you are there when she blows the candles out.',
    ],
  },
};

export const CREDITS = [
  ['Concept, design & narrative', 'THE SILENT ROOM team'],
  ['Engine', 'React · TypeScript · Zustand · Framer Motion'],
  ['Sound', 'Synthesised in real time with the Web Audio API — no samples'],
  ['Typography', 'Cormorant Garamond · IBM Plex Mono'],
  ['Thanks', 'to everyone who has ever been stuck in a room of their own making'],
];
