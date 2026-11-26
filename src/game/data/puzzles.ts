import type { PuzzleDef } from '../types';

export function caesar(text: string, shift: number): string {
  return text.replace(/[A-Z]/g, (ch) =>
    String.fromCharCode(((ch.charCodeAt(0) - 65 + shift + 26 * 10) % 26) + 65),
  );
}

export const CIPHER_PLAIN =
  'N KEPT HER SECRETS IN THIS CABINET. THE LOCK ANSWERS TO WHAT STILL GLOWS AFTER THE FLAME IS GONE.';
export const CIPHER_SHIFT = 14;
export const CIPHER_TEXT = caesar(CIPHER_PLAIN, CIPHER_SHIFT);

const list: PuzzleDef[] = [
  // ═════════ ROOM 01 — THE AWAKENING
  {
    id: 'p1', room: 'r1', title: 'The Backward Clock', kind: 'Time · Deduction', type: 'clock',
    prompt: 'The clock’s hands spin backward until you touch them. A note scratched into the bezel: “Set me to when it really happened.”',
    config: { start: { h: 10, m: 10 } },
    solution: { h: 2, m: 14 },
    nudges: { '2:0': 'The clock agrees with you. That’s the problem — it never knew it was wrong.' },
    wrong: [
      'The hands click into place, then drift backward again.',
      'Somewhere behind the wall, a second clock ticks once. Not yet.',
      'The bezel stays shut. The note seems to have more scratches than before.',
    ],
    hints: [
      'The diary’s last bound page talks about this clock.',
      'She read the time off this clock — but she also says how wrong it always was.',
      'The clock read 2:00 and ran fourteen minutes slow. Set the real time.',
    ],
    onSolve: { items: ['brass-key'], clues: ['m-fire'], sfx: 'success' },
    reveal: 'The hands lock at 2:14 and stop spinning. The back of the clock swings open: a small brass key, taped in place.\n\nAnd a smell you know from somewhere: hot dust, melting plastic. Fourteen minutes past two. You were awake then. You were not in this room.',
  },
  {
    id: 'p2', room: 'r1', title: 'The Torn Pages', kind: 'Sequence', type: 'order',
    prompt: 'Five pages, torn out of the diary. Put them back in the order they were written. The diary binds them only when the days follow each other.',
    config: { items: ['d4', 'd1', 'd5', 'd3', 'd2'] },
    solution: ['d1', 'd2', 'd3', 'd4', 'd5'],
    wrong: [
      'The binding won’t take them. Some days refuse to follow one another.',
      'The thread snags. Read how each page refers to the one before it.',
    ],
    hints: [
      'Only one page gives a real date. Everything else is “the day after” something.',
      'The storm comes first. Each other page names the event it follows.',
      'Storm → wire → electrician → humming → past midnight.',
    ],
    onSolve: { removeItems: ['pages'], clues: ['diary-date'], sfx: 'page' },
    reveal: 'The pages slide home and the diary closes on its own weight. Storm on the 9th of October. Two days. The day after. The day after. Past midnight.\n\nThe last night of the diary is the 14th of October.\n\nIt doesn’t read like your handwriting. You tell yourself handwriting changes.',
  },
  {
    id: 'p3', room: 'r1', title: 'The Keypad', kind: 'Code · Cross-reference', type: 'code',
    prompt: 'A four-digit keypad on a steel door. The keys are worn, but no more on some than on others. Someone typed a date here many times.',
    config: { length: 4 },
    solution: ['1410'],
    nudges: { '1014': 'The lock considers it. It wants the date the way she wrote dates.', '0214': 'A time is not a date. The lock wants the day.', '0910': 'That is when it started. The door wants when it ended.' },
    wrong: ['A dry click. The red diode blinks once, then goes dark.', 'The door does not move. The keypad is warm, as if it had been used a moment ago.'],
    hints: [
      'The door remembers the last night of the diary.',
      'Reconstruct the diary to find which day it ends on. The phone tells you how she wrote dates.',
      'Day first, then month: the 14th of the 10th month.',
    ],
    onSolve: { flags: ['door1'], sfx: 'door' },
    reveal: 'Fourteen. Ten. The bolt pulls back with a sound like a breath let out.\n\nYou realise the room you woke in is a girl’s room. A paper crown on the shelf. Glow-in-the-dark stars. You are a grown man. You do not know whose bed you slept in.',
  },

  // ═════════ ROOM 02 — THE FORGOTTEN OFFICE
  {
    id: 'p4', room: 'r2', title: 'The Sister’s Code', kind: 'Cipher', type: 'cipher',
    prompt: 'The filing cabinet has a five-letter combination lock. The coded letter on the desk was written for whoever would open it.',
    config: { text: CIPHER_TEXT, instruction: '“Count every letter back by the minutes on the stopped clock.”', letters: 5 },
    solution: ['EMBER'],
    nudges: { ASHES: 'Ashes don’t glow. Read the last line again.', ASH: 'Ash doesn’t glow — and the lock wants five letters.', COALS: 'Close. Coals glow, but she chose a smaller word for what is left of a fire.', SPARK: 'A spark comes before the flame, not after.' },
    wrong: ['The dials grind and stick.', 'Nothing. The lock is colder than the room.'],
    hints: [
      'The shift number is on the clock you fixed in the first room.',
      'Shift back by 14. Then read what the lock “answers to”.',
      'What still glows after the flame is gone? Five letters.',
    ],
    onSolve: { clues: ['c-inspect', 'c-elec', 'm-inspect'], items: ['photo-b'], sfx: 'open' },
    reveal: 'E-M-B-E-R. The drawer rolls out. Inside: an inspection report, a letter from an electrician, half a photograph.\n\nThe report is signed by the owner of the house. E. Ward. The same name as the coat. You see an inspector at a kitchen table, sliding a form toward you, and you are holding the pen.',
  },
  {
    id: 'p5', room: 'r2', title: 'Two Truths', kind: 'Deduction · Cross-room', type: 'select',
    prompt: 'Everything on this desk claims to be true. Find the two statements that cannot both be true.',
    config: {
      pick: 2,
      options: [
        { id: 's-storm', clue: 'd1', text: 'Diary: the storm hit on the 9th of October.' },
        { id: 's-fixed', clue: 'd3', text: 'Diary: an electrician came and fixed the panel properly.' },
        { id: 's-receipt', clue: 'c-receipt', text: 'Receipt: wire and a 30 A fuse were bought on 11 October by E. Ward.' },
        { id: 's-declined', clue: 'c-elec', text: 'Harlow Electric: “We declined the job. We did not touch your panel.”' },
        { id: 's-inspect', clue: 'c-inspect', text: 'Inspection: breaker 3 is failing; the client declined a new panel.' },
        { id: 's-wire', clue: 'd2', text: 'Diary: E. came home with a spool of wire two days after the storm.' },
      ],
    },
    solution: ['s-fixed', 's-declined'],
    wrong: ['Those two can live side by side. Look for the one the house is built on.', 'Both of those could be true at once.'],
    hints: [
      'Only statements you have found appear here. Bring the diary pages and the cabinet’s documents.',
      'Who worked on the panel on the 12th?',
      'The diary says an electrician fixed it. The electrician says otherwise.',
    ],
    onSolve: { clues: ['m-rewire'], sfx: 'whisper' },
    reveal: 'Nobody fixed the panel. Someone told her a man had done it properly.\n\nThe diary isn’t yours. It is hers — N. — and “E.” is the one who lied to her. The coat in her room says E. WARD. The licence under the blotter says ELIAS WARD.\n\nWhen you pull the papers off the wall, the plaster behind them is hollow. A safe.',
  },
  {
    id: 'p6', room: 'r2', title: 'The Stair Game', kind: 'Pattern', type: 'code',
    prompt: 'A small wall safe with a four-digit dial. Scratched beside it, in the girl’s handwriting: “you never got to the end.”',
    config: { length: 4 },
    solution: ['4256'],
    nudges: { '4242': 'The first half sits right. The second does not.', '4250': 'The gaps between them grow. They don’t stay the same.', '4254': 'The gaps between them grow. They don’t stay the same.' },
    wrong: ['The dial spins freely and stops on nothing.', 'A soft clunk. Not the right one.'],
    hints: [
      'The corkboard holds the game. Look at how much each number grows.',
      'The gaps are 4, 6, 8, 10… or think of each number as n × (n + 1).',
      'The next two numbers are 42 and 56.',
    ],
    onSolve: { items: ['observation-key', 'tape'], sfx: 'open' },
    reveal: 'The safe door opens on a key tagged OBS. and a reel of tape labelled “for E. — side A: the song. side B: don’t.”\n\nYou remember sitting on the stairs with a small girl, counting. She always stopped at thirty and laughed. You never finished it for her.',
  },

  // ═════════ ROOM 03 — THE OBSERVATION ROOM
  {
    id: 'p7', room: 'r3', title: 'Side A: The Song', kind: 'Audio · Memory', type: 'tones',
    prompt: 'The tape plays a melody on four hummed notes, low to high. The machine won’t play side B until someone hums it back.',
    config: { notes: [220, 261.63, 329.63, 392], sequence: [1, 3, 0, 2, 2, 3] },
    solution: [1, 3, 0, 2, 2, 3],
    wrong: ['The tape hisses and the melody slips away. Listen again.', 'Wrong note. The tape rewinds itself.'],
    hints: [
      'Press “Play tape”. Each note lights up a key as it plays. Watch and listen.',
      'There are six notes. Keys are ordered from the lowest pitch (left) to the highest (right).',
      'Second key, fourth, first, third, third, fourth.',
    ],
    onSolve: { clues: ['m-tape', 'c-tape-b'], flags: ['cams'], sfx: 'whisper' },
    reveal: 'The tape clicks over to side B, and a girl’s voice fills the room:\n“Elias, the walls are humming. Please come down and look. Please.”\n\nThen another voice, recorded much later, slurred and close. Your voice.\n“Stop trying to remember. Your memories are the reason you cannot leave.”\n\nThe voice in the speakers was never someone else’s. Behind you, the monitors flicker on.',
  },
  {
    id: 'p8', room: 'r3', title: 'The Feeds', kind: 'Visual · Sequence', type: 'cameras',
    prompt: 'The terminal asks for a four-digit route code: the camera numbers in the order the figure passed them.',
    config: {
      feeds: [
        { cam: 1, place: 'Bedroom corridor', time: '02:03:41', pose: 'door' },
        { cam: 2, place: 'Office', time: '01:52:09', pose: 'desk' },
        { cam: 3, place: 'Observation', time: '02:09:27', pose: 'screens' },
        { cam: 4, place: 'Cellar stairs', time: '02:13:18', pose: 'stairs' },
      ],
      length: 4,
    },
    solution: ['2134'],
    nudges: { '1234': 'The cameras are numbered by where they hang, not by when he passed.', '4312': 'Backwards. He walked toward the cellar, not away from it.' },
    wrong: ['ROUTE REJECTED. The figure on the screens tilts its head.', 'ROUTE REJECTED.'],
    hints: [
      'Each feed has a timestamp. The order is the order of time, not of camera numbers.',
      '01:52 is the earliest. Which camera is that?',
      'Office (2), bedroom corridor (1), observation (3), cellar stairs (4).',
    ],
    onSolve: { clues: ['c-feeds', 'm-route'], sfx: 'buzz' },
    reveal: 'ROUTE ACCEPTED. The feeds play together. A man in a grey coat crosses the office, stands outside a girl’s door without knocking, sits in this chair watching these screens, then goes down the cellar stairs.\n\nNobody has been watching you. The figure on every camera is the one doing the watching.',
  },
  {
    id: 'p9', room: 'r3', title: 'Identify', kind: 'Deduction · Cross-room', type: 'text',
    prompt: 'IDENTIFY THE FIGURE ON CAM 4.  Name required.',
    config: { placeholder: 'NAME', maxLength: 24 },
    solution: ['ELIAS', 'ELIAS WARD'],
    nudges: { NORA: 'Nora was upstairs. The figure on the cellar stairs is wearing a man’s coat.', 'NORA WARD': 'Nora was upstairs. The figure on the cellar stairs is wearing a man’s coat.', 'E WARD': 'INITIAL INSUFFICIENT. FIRST NAME REQUIRED.', WARD: 'SURNAME INSUFFICIENT. FIRST NAME REQUIRED.', 'E': 'INITIAL INSUFFICIENT.' },
    wrong: ['NO RECORD.', 'NO RECORD. The cursor blinks, patient.'],
    hints: [
      'What is the figure wearing? You have seen that coat before.',
      'The coat in the girl’s room has a name tag. The office hides a full name.',
      'The licence under the office blotter: ELIAS WARD.',
    ],
    onSolve: { flags: ['door3'], sfx: 'door' },
    reveal: 'IDENTITY CONFIRMED: ELIAS WARD.\nWELCOME HOME.\n\nThe reflection in the glass stops being late. It is just you. The cellar door unlocks with a heavy, deliberate sound, as if it had been waiting for you to say your own name.',
  },

  // ═════════ ROOM 04 — THE BASEMENT
  {
    id: 'p10', room: 'r4', title: 'The Panel', kind: 'Logic', type: 'switches',
    prompt: 'Six breakers, all down. A brass plaque bolted above them lists the rules. Raise exactly the right ones.',
    config: { count: 6 },
    solution: [false, true, false, true, true, false],
    wrong: ['The lights stutter and die. The panel ticks as it cools.', 'A low thump through the floor. Not like that.'],
    hints: [
      'Rule 1 refers to a breaker named in the inspection report. Rule 6 refers to something you counted on the way down.',
      'Breaker 3 stays down. The stairs are eleven steps: three breakers whose numbers add to 11.',
      'Raise 2, 4 and 5.',
    ],
    onSolve: { flags: ['power'], sfx: 'buzz' },
    reveal: 'Two, four, five. The bulbs in the cellar come on one at a time, yellow and weak.\n\nThe rules are in your handwriting. You wrote them after. You made the house into a test you could pass, because the real thing could not be passed.',
  },
  {
    id: 'p11', room: 'r4', title: 'The Fuse Board', kind: 'Drag & Drop · Calculation', type: 'fuses',
    prompt: 'Four empty fuse sockets, four labelled circuits. A tin of fuses beside them. Fit each circuit with its rated fuse. Nothing higher.',
    config: {
      sockets: ['HALL', 'BEDROOM', 'KITCHEN', 'HEATER'],
      labels: { HALL: 'HALL', BEDROOM: 'BEDROOM', KITCHEN: 'KITCHEN', HEATER: 'HEATER' },
      fuses: [
        { id: 'f15', amps: 15 },
        { id: 'f30', amps: 30 },
        { id: 'f5', amps: 5 },
        { id: 'f20', amps: 20 },
        { id: 'f10', amps: 10 },
      ],
    },
    solution: { HALL: 5, BEDROOM: 10, KITCHEN: 15, HEATER: 20 },
    nudges: { has30: 'You hold the thirty a moment too long. Your hand knows this fuse.' },
    wrong: ['A fuse wire glows white and you snatch your hand away.', 'The board hums wrong. Something is under-rated, or over.'],
    hints: [
      'The inspection report gives the voltage and each circuit’s load.',
      'Current = load ÷ voltage. 1150 W ÷ 230 V = 5 A.',
      'Hall 5, Bedroom 10, Kitchen 15, Heater 20. The 30 belongs nowhere.',
    ],
    onSolve: { clues: ['m-fuse'], flags: ['fuses'], sfx: 'success' },
    reveal: 'Twenty amps in the heater socket. The board settles into a steady hum.\n\nThe thirty-amp fuse stays in the tin. You remember it in your coat pocket. You remember the heater socket and the satisfying click when you pushed it in. It stopped tripping. That was the point. That was the whole point.',
  },
  {
    id: 'p12', room: 'r4', title: 'The Route Back', kind: 'Cross-room · Sequence', type: 'levers',
    prompt: 'Four levers on the far wall, each marked with a scratched symbol. A last plaque: “WALK IT AGAIN.”',
    config: { symbols: ['◯', '✕', '△', '□'] },
    solution: ['△', '□', '◯', '✕'],
    wrong: ['The levers snap back up together. The house exhales.', 'Wrong. Somewhere upstairs, a door closes softly.'],
    hints: [
      '“Walk it again”: the route you saw on the cameras.',
      'Each camera had a symbol scratched into its housing. Put the symbols in the order of the route.',
      'Office △, bedroom corridor □, observation ◯, cellar stairs ✕.',
    ],
    onSolve: { flags: ['door4'], sfx: 'door' },
    reveal: 'Office. Her door. The screens. The stairs.\n\nWith the last lever, a door at the back of the cellar opens. Behind it is a staircase going up, which shouldn’t be possible. At the top is a room that smells of smoke and birthday candles.',
  },

  // ═════════ ROOM 05 — THE LAST MEMORY
  {
    id: 'p13', room: 'r5', title: 'Reconstruction', kind: 'Multi-room synthesis', type: 'memories',
    prompt: 'Six memories, given back to you one puzzle at a time. Lay them out in the order they happened. Nothing will open until you have told it truthfully.',
    config: { items: ['m-fire', 'm-tape', 'm-inspect', 'm-route', 'm-rewire', 'm-fuse'] },
    solution: ['m-inspect', 'm-rewire', 'm-fuse', 'm-tape', 'm-route', 'm-fire'],
    wrong: ['The memories won’t hold that shape. One of them arrives before its cause.', 'No. You are still telling it the comfortable way.'],
    hints: [
      'Every memory has a time. Some are written as times, some as “the night before” or “the day the electrician left”.',
      'August comes first. The electrician refused on the 12th; the fuse went in the night before the fire.',
      'Inspection → the lie → the thirty → her voice → the walk → the clock.',
    ],
    onSolve: { flags: ['truth'], sfx: 'whisper' },
    reveal: 'You signed the form. You lied about the electrician. You pushed in the thirty. She asked you to come down and look. You walked past her door. At 2:14 the heater circuit failed and the fire started in the wall of her room.\n\nIt wasn’t a stranger’s house. It wasn’t a stranger’s puzzle. Every lock in this house was a memory you had locked yourself, and you’ve just opened the last one.\n\nThe door in front of you is unlocked now. It always opened from this side.',
  },
];

export const PUZZLES: Record<string, PuzzleDef> = Object.fromEntries(list.map((p) => [p.id, p]));
export const PUZZLE_LIST = list;
