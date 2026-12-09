/*! Copyright (c) 2016 Tony Kuzub. All rights reserved. Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). Distribution and reuse, in part or in any form, is strictly frowned upon; usage and permissions: 1@like.audio */
/**
 * REMT, the plate reverb's remote (user, 2026-12-09: "REMT that is a plate reverb that has a long and short button"):
 * LONG (4.5 s) and SHORT (1.8 s), one in at a time, each with its lamp; the red lamp (the plate in, press: out) and
 * MIX at the foot.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';

const W = 55.49, C = W / 2;

const PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    { kind: 'text', at: [C, 178], s: 'PLATE', size: 3.4 },
    { kind: 'led', label: 'LONG', at: [C, 160], colour: 'amber', meter: 'long', size: 5 },
    { kind: 'push', key: 'length', label: 'LONG (4.5 s)', at: [C, 147], d: 13, colour: 'white', value: 1 },
    { kind: 'text', at: [C, 135], s: 'LONG', size: 3 },
    { kind: 'led', label: 'SHORT', at: [C, 120], colour: 'amber', meter: 'short', size: 5 },
    { kind: 'push', key: 'length', label: 'SHORT (1.8 s)', at: [C, 107], d: 13, colour: 'white', value: 0 },
    { kind: 'text', at: [C, 95], s: 'SHORT', size: 3 },
    { kind: 'push', key: 'insert', label: 'IN (the lamp: lit, the plate in)', at: [C, 70], d: 11, colour: 'red' },
    { kind: 'knob', key: 'mix', label: 'MIX', at: [C, 36], d: 10, min: 0, max: 100, step: 1, unit: '%', ticks: 5, scale: [[0, 'DRY'], [100, 'WET']] },
    { kind: 'text', at: [C, 26], s: 'MIX', size: 2.4 },
  ],
};

export const REMT: InsertFace = { id: 'REMT', label: 'Plate Reverb Remote', groups: [], panel: PANEL };
