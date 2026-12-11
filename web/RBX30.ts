/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * RBX30, the stereo spring reverb's remote (user, 2026-12-09: "RBX30 this is a stereo remote control for a LEFT and
 * right", "a red glowing light in the middle", "elma knobs"): the remote box stood on end as a module. DECAY TIME
 * LEFT on top, RIGHT below (2 … 4.5 s, the box's own legends 2 · 2,5 · 3 · 3,5 · 4 · 4,5), the red lamp between them
 * (lit: the reverb in; press it: out), MIX at the foot (how much of the return over the dry).
 */

import type { Cap, InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';

const W = 55.49, C = W / 2;
const SEC: [number, string][] = [[2, '2'], [2.5, '2,5'], [3, '3'], [3.5, '3,5'], [4, '4'], [4.5, '4,5']];
// caps: LEFT red, RIGHT green (user, 2026-12-10). Over each knob its side's return on a square mini meter, a piece
// of masking tape over that (user, 2026-12-10: "2 square mini meters for each reverb return … decay time can go away")
// the meters twice the size, the tape on the top of the meter's bezel (user, 2026-12-11: "2X meter size tap on top of
// mter bezel"): as big as the panel lets two of them be; the tape below the needle, above the knob, on the meter
// (user, 2026-12-11: "below the needle above the knob on top of the meter"): on the bezel's dark foot
const VU = 42;
const decay = (key: string, label: string, y: number, side: string, cap: Cap, meter: string): PanelItem[] => [
  { kind: 'vu', at: [C, y + 40], w: VU, h: VU, meter, square: true },
  { kind: 'html', key: `tape_${side.toLowerCase()}`, at: [C, y + 40 - VU / 2 + 4], w: 40 },
  { kind: 'knob', key, label: `DECAY ${label}`, at: [C, y], d: 20, barrel: true, min: 2, max: 4.5, step: 0.1, unit: 's', ticks: 6, scale: SEC, cap },
  { kind: 'text', at: [C - 20, y - 15], s: 'sec', size: 2.6 },
  { kind: 'text', at: [C + 20, y - 15], s: side, size: 3.4 },
];

const PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    ...decay('decay_l', 'LEFT', 132, 'L', 'red', 'ret_l'),
    ...decay('decay_r', 'RIGHT', 48, 'R', 'green', 'ret_r'),
    // the red glowing light in the middle: the reverb in (press: out); IN beside it, a little lower
    { kind: 'push', key: 'insert', label: 'IN (the lamp: lit, the reverb in)', at: [C, 116], d: 7, colour: 'red' },
    { kind: 'text', at: [C + 8, 113], s: 'IN', size: 2.4 },
    { kind: 'knob', key: 'mix', label: 'MIX', at: [C - 12, 27], d: 8, min: 0, max: 100, step: 1, unit: '%', ticks: 5, scale: [[0, 'DRY'], [100, 'WET']] },
    { kind: 'text', at: [C + 14, 27], s: 'MIX', size: 2.4 },
  ],
};

export const RBX30: InsertFace = { id: 'RBX30', label: 'SPRING', groups: [], panel: PANEL };
