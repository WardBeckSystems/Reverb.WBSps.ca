/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * RMA-404, the defective module (user, 2026-12-09: "a RMA-404 this is a defective module. This module generates
 * noises, buzzes, hums. it also generates flutter and cross talk each needs a switch"). A key per fault, its red
 * lamp on a wire beside it: NOISE, BUZZ, HUM, FLUTTER, CROSSTALK; 60 (the mains for BUZZ and HUM, out: 50 Hz); the
 * red IN key at the foot, the amber FAULT lamp lit while any is in.
 */

import type { InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';

const W = 55.49;
const row = (key: string, label: string, y: number, what: string): PanelItem[] => [
  { kind: 'text', at: [W / 2, y + 8.5], s: label, size: 2.6 },
  { kind: 'wire', from: [17, y], to: [40, y] },
  { kind: 'push', key, label: `${label}: ${what}`, at: [17, y], d: 9.5, colour: 'white' },
  { kind: 'led', label, at: [40, y], colour: 'red', when: ['insert', key] },
];

const PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    { kind: 'led', label: 'FAULT (any defect in)', at: [W / 2, 184], colour: 'amber', meter: 'fault', size: 5.5 },
    ...row('noise', 'NOISE', 160, 'hiss, pink, −50 dBFS'),
    ...row('buzz', 'BUZZ', 136, 'a ground-loop buzz at twice the mains, −46 dBFS'),
    ...row('hum', 'HUM', 112, 'mains hum and its 2nd and 3rd harmonics, −40 dBFS'),
    ...row('flutter', 'FLUTTER', 88, 'wow 0.6 Hz and flutter 7 Hz, about 0.25 %'),
    ...row('crosstalk', 'CROSSTALK', 64, 'each channel −30 dB of its neighbours, rising with frequency'),
    { kind: 'push', key: 'hz60', label: '60 Hz mains (out: 50 Hz)', at: [17, 42], d: 7, colour: 'black' },
    { kind: 'text', at: [17, 35], s: '60', size: 2.4 },
    // IN beside its key, a little lower (user, 2026-12-10); a piece of masking tape at the foot
    { kind: 'html', key: 'tape', at: [W / 2, 25], w: 44 },
    { kind: 'push', key: 'insert', label: 'IN', at: [40, 42], d: 9, colour: 'red' },
    { kind: 'text', at: [49, 38], s: 'IN', size: 2.4 },
  ],
};

export const RMA404: InsertFace = { id: 'RMA-404', label: 'DEFECTS', groups: [], panel: PANEL };
