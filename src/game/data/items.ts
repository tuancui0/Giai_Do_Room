import type { ItemDef } from '../types';

export const ITEMS: Record<string, ItemDef> = {
  'brass-key': {
    id: 'brass-key',
    name: 'Small brass key',
    text: 'It was taped inside the clock’s back panel. The bow is worn smooth by a thumb. It fits something small.',
  },
  pages: {
    id: 'pages',
    name: 'Torn diary pages',
    text: 'Five loose pages in a careful, rounded hand. Not in order. They belong inside the diary.',
  },
  'photo-a': {
    id: 'photo-a',
    name: 'Photograph (left half)',
    text: 'A girl in a paper crown blowing at candles. The photo is torn straight down the middle.',
  },
  'photo-b': {
    id: 'photo-b',
    name: 'Photograph (right half)',
    text: 'A man’s shoulder and a grey coat sleeve. Torn down the middle. The edge looks like it would meet another.',
  },
  photo: {
    id: 'photo',
    name: 'Birthday photograph',
    text: 'Whole again. A girl in a paper crown, a man in a grey coat behind her, smiling at someone off-camera. On the back: “N. — 17. E. promised he’d fix the lights before the party.”',
  },
  'observation-key': {
    id: 'observation-key',
    name: 'Key tagged “OBS.”',
    text: 'A long key on a red tag. The tag reads OBS. in your handwriting. You don’t know how you know that.',
  },
  tape: {
    id: 'tape',
    name: 'Reel of tape',
    text: 'A reel of quarter-inch tape. The label: “for E. — side A: the song. side B: don’t.”',
  },
};
