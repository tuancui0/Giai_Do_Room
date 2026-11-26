import type { ClueDef } from '../types';

const list: ClueDef[] = [
  // ───────── Room 01
  {
    id: 'c-voice', room: 'r1', kind: 'message', title: 'The voice in the speakers',
    text: '“Your memories are the reason you cannot leave.” A man’s voice, close, tired. It came from a speaker you cannot find.',
  },
  {
    id: 'diary-last', room: 'r1', kind: 'document', title: 'Diary — the last bound page',
    text: 'The smoke alarm woke me. I looked at the clock beside my bed and it read exactly two. It has run fourteen minutes slow ever since Dad dropped it, and nobody ever fixed it, so it was later than that. I can smell it. I’m going to the door.',
  },
  {
    id: 'coat-tag', room: 'r1', kind: 'observation', title: 'The grey coat',
    text: 'A man’s grey wool coat, too large for this room. A tag is sewn into the lining in block capitals: E. WARD.',
  },
  {
    id: 'phone-1', room: 'r1', kind: 'message', title: 'Message — unknown number',
    text: '“Day first. Then the month. That’s how she wrote every date.”',
  },
  {
    id: 'phone-2', room: 'r1', kind: 'message', title: 'Message — unknown number',
    text: '“Every page you put back in order is a night you already lived.”',
  },
  {
    id: 'phone-3', room: 'r1', kind: 'message', title: 'Message — unknown number',
    text: '“He lied to her. You still think ‘he’ is someone else.”',
  },
  {
    id: 'phone-4', room: 'r1', kind: 'message', title: 'Message — unknown number',
    text: '“The number you keep seeing doesn’t exist because you cancelled it. It was yours.”',
  },
  { id: 'd1', room: 'r1', kind: 'document', title: 'Diary page — “the storm”',
    text: 'The storm hit the house on the 9th of October. We lost power for two full days. E. lit every candle we owned and said fear is just bad wiring in the head.' },
  { id: 'd2', room: 'r1', kind: 'document', title: 'Diary page — “the wire”',
    text: 'The power came back the day the storm finally let go of us — two days after it hit. That same afternoon E. came home with a spool of wire and wouldn’t say what it was for.' },
  { id: 'd3', room: 'r1', kind: 'document', title: 'Diary page — “the electrician”',
    text: 'The day after the wire, an electrician came. He went down to the panel and fixed it properly, E. says. E. says it’s the best work on the street now. I didn’t see the man leave.' },
  { id: 'd4', room: 'r1', kind: 'document', title: 'Diary page — “the humming”',
    text: 'The day after the electrician, E. told me everything was fine and that I should stop asking. By night the walls in my room were humming, very low, like a held breath.' },
  { id: 'd5', room: 'r1', kind: 'document', title: 'Diary page — “past midnight”',
    text: 'It is past midnight, so it is the next day now. The humming is louder than the storm ever was. I recorded a message for E. on his tape machine. I hope he listens to it before he sleeps.' },
  {
    id: 'diary-date', room: 'r1', kind: 'observation', title: 'Reconstructed diary',
    text: 'In order, the pages run from the storm (the 9th of October) to a night that began after midnight — five days later. The diary ends on the 14th of October.',
  },

  // ───────── Room 02
  {
    id: 'c-receipt', room: 'r2', kind: 'document', title: 'Receipt — Harlow Hardware',
    text: '11 Oct. 1 × spool 2.5 mm² copper wire. 1 × ceramic cartridge fuse, 30 A. Paid in cash. Signed: E. Ward.',
  },
  {
    id: 'c-wallet', room: 'r2', kind: 'document', title: 'Wallet under the blotter',
    text: 'A driving licence: ELIAS WARD. The photo has been scratched out with a key. Folded behind it, a school photo: “Nora Ward — Year 12.”',
  },
  {
    id: 'c-cipher', room: 'r2', kind: 'document', title: 'Letter in a sister’s code',
    text: 'Plain words at the top: “Count every letter back by the minutes on the stopped clock.” Below them, a block of nonsense letters.',
  },
  {
    id: 'c-notes', room: 'r2', kind: 'observation', title: 'Notes on the corkboard',
    text: 'A girl’s handwriting on index cards: “The stair game: 2, 6, 12, 20, 30 … You always gave up before the next two.” Someone else has written underneath, pressing hard: “The safe wants the next two.”',
  },
  {
    id: 'c-inspect', room: 'r2', kind: 'document', title: 'Electrical inspection — 3 August',
    text: 'Supply: 230 V. Measured circuit loads — HALL lights: 1150 W. BEDROOM: 2300 W. KITCHEN: 3450 W. Basement HEATER: 4600 W. Each circuit must be fused at exactly its rated current (load ÷ voltage) and never higher. Breaker 3 is failing: keep it isolated. Recommendation: replace panel. Client response: declined. Signed — E. Ward.',
  },
  {
    id: 'c-elec', room: 'r2', kind: 'document', title: 'Letter — Harlow Electric, 12 October',
    text: 'To the owner. We attended today and declined the job. We did not touch your panel. Our advice stands: replace it. Do not fit larger fuses to stop it tripping — that is how houses burn.',
  },

  // ───────── Room 03
  {
    id: 'c-cam-symbols', room: 'r3', kind: 'observation', title: 'Camera housings',
    text: 'Each camera housing has a symbol scratched into it. CAM 1 — □. CAM 2 — △. CAM 3 — ◯. CAM 4 — ✕.',
  },
  {
    id: 'c-feeds', room: 'r3', kind: 'observation', title: 'Recorded feeds — 14 October',
    text: 'CAM 1, bedroom corridor: 02:03:41. CAM 2, office: 01:52:09. CAM 3, this room: 02:09:27. CAM 4, cellar stairs: 02:13:18. The same figure in a grey coat on each.',
  },
  {
    id: 'c-tape-b', room: 'r3', kind: 'message', title: 'Tape — side B',
    text: 'Your own voice, recorded months later, slurred: “Stop trying to remember. Your memories are the reason you cannot leave. Say it until it’s true.”',
  },
  {
    id: 'c-reflection', room: 'r3', kind: 'observation', title: 'The one-way glass',
    text: 'The reflection in the observation glass wears a grey coat. You are not wearing a coat.',
  },

  // ───────── Room 04
  {
    id: 'c-stairs', room: 'r4', kind: 'observation', title: 'The cellar stairs',
    text: 'You count the steps on the way down without meaning to. Eleven.',
  },
  {
    id: 'c-rules', room: 'r4', kind: 'document', title: 'Brass plaque on the panel',
    text: 'Engraved in the same block capitals as the coat tag: 1. NEVER THE FAILING ONE. 2. EXACTLY THREE ON. 3. ONE AND TWO NEVER TOGETHER. 4. IF FOUR, THEN FIVE. 5. SIX ONLY WHEN ONE IS DOWN. 6. THE NUMBERS THAT ARE ON ADD UP TO THE STAIRS.',
  },

  // ───────── Letter pieces (optional)
  { id: 'letter-1', room: 'r1', kind: 'letter', title: 'Letter fragment I',
    text: 'Elias — if you are reading this, the house is still holding you. I know you. You’ll sit in my room and wind the clock backwards.' },
  { id: 'letter-2', room: 'r2', kind: 'letter', title: 'Letter fragment II',
    text: 'I was never afraid of the fire. I was afraid of the way you looked at that panel, like it was a verdict on you.' },
  { id: 'letter-3', room: 'r3', kind: 'letter', title: 'Letter fragment III',
    text: 'You weren’t careless. You were tired, and proud, and trying to keep us from losing the house. That’s all it ever was.' },
  { id: 'letter-4', room: 'r4', kind: 'letter', title: 'Letter fragment IV',
    text: 'Leave the clock stopped. Open the door. I’ll be in every room you remember kindly. — N.' },

  // ───────── Memories (granted by puzzles) — ordered in the final room
  { id: 'm-inspect', room: 'r2', kind: 'memory', order: 1, stamp: 'August',
    title: 'Memory — the signature',
    text: 'An inspector at the kitchen table, sliding a form across. “It will burn if you over-fuse that heater.” You signed that you’d replace the panel. You never meant to.' },
  { id: 'm-rewire', room: 'r2', kind: 'memory', order: 2, stamp: 'The day the electrician left',
    title: 'Memory — the lie',
    text: 'The electrician refused and drove away. You rewired the panel yourself that night and told Nora a man had done it properly. It was easier than saying you couldn’t afford to be wrong.' },
  { id: 'm-fuse', room: 'r4', kind: 'memory', order: 3, stamp: 'The night before',
    title: 'Memory — the thirty',
    text: 'The heater kept tripping. You took the thirty-amp fuse from your coat pocket and pushed it into the socket meant for twenty. It stopped tripping. You went to bed pleased.' },
  { id: 'm-tape', room: 'r3', kind: 'memory', order: 4, stamp: '01:40',
    title: 'Memory — her voice',
    text: 'Nora on your tape machine: “Elias, the walls are humming. Please come down and look. Please.” You heard it. You were angry that she still didn’t trust your work.' },
  { id: 'm-route', room: 'r3', kind: 'memory', order: 5, stamp: '01:52 – 02:13',
    title: 'Memory — the walk',
    text: 'The office. Her door — you stood outside it and did not knock. The room of screens you built to feel safe. Then the cellar stairs, eleven of them.' },
  { id: 'm-fire', room: 'r1', kind: 'memory', order: 6, stamp: '02:14',
    title: 'Memory — the clock',
    text: 'Fourteen minutes past two. The heater circuit failed in a white flash. The alarm. Her clock stopped. You were in the cellar. She was upstairs.' },
];

export const CLUES: Record<string, ClueDef> = Object.fromEntries(list.map((c) => [c.id, c]));
export const CLUE_ORDER = list.map((c) => c.id);
export const MEMORY_IDS = list.filter((c) => c.kind === 'memory').map((c) => c.id);
export const LETTER_IDS = list.filter((c) => c.kind === 'letter').map((c) => c.id);
