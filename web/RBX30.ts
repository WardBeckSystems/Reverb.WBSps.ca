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
// caps: LEFT red, RIGHT green (user, 2026-12-10)
const decay = (key: string, label: string, y: number, side: string, cap: Cap): PanelItem[] => [
  // as big as the McCurdy's DR knob (user, 2026-12-09: "thes knobs should be the same size as the dr knob in the mccurdy")
  { kind: 'knob', key, label: `DECAY ${label}`, at: [C, y], d: 27, min: 2, max: 4.5, step: 0.1, unit: 's', ticks: 6, scale: SEC, cap },
  { kind: 'text', at: [C - 20, y - 19], s: 'sec', size: 2.6 },
  { kind: 'text', at: [C + 20, y - 19], s: side, size: 3.4 },
];

const PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    ...decay('decay_l', 'LEFT', 163, 'L', 'red'),
    // the red glowing light in the middle: the reverb in (press: out)
    { kind: 'push', key: 'insert', label: 'IN (the lamp: lit, the reverb in)', at: [C, 121], d: 11, colour: 'red' },
    { kind: 'text', at: [C, 111], s: 'decay time', size: 2.8 },
    ...decay('decay_r', 'RIGHT', 77, 'R', 'green'),
    { kind: 'knob', key: 'mix', label: 'MIX', at: [C, 35], d: 10, min: 0, max: 100, step: 1, unit: '%', ticks: 5, scale: [[0, 'DRY'], [100, 'WET']] },
    { kind: 'text', at: [C, 26], s: 'MIX', size: 2.4 },
  ],
};

export const RBX30: InsertFace = { id: 'RBX30', label: 'SPRING', groups: [], panel: PANEL };
