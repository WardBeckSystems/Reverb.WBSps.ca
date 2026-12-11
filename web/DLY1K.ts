/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * DLY-1K, a delay dialled 1 … 1000 ms (user, 2026-12-09: "I would like a DLY-1k this is a delay this is dialable from
 * 1-1000 miliseconds", "it should have dot matrix for each digit", "and a tap feature", "I want two of those on the
 * rack"). Four red dot-matrix digits, each with its ▲ / ▼ (a thousand, a hundred, ten, one); the TIME knob for the
 * sweep; TAP: press twice, the time between is the delay; the red key (in / out) at the foot.
 */

import type { InsertFace, Panel, Setting } from '../../src/modules/insert-rack';
import { dotName } from '../../src/views/xtm/lib/dot-name';

const W = 55.49, C = W / 2;

const PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    { kind: 'html', key: 'digits', at: [C, 160], w: 52 },
    { kind: 'text', at: [C, 140], s: 'ms', size: 3 },
    { kind: 'knob', key: 'ms', label: 'TIME', at: [C, 112], d: 18, min: 1, max: 1000, step: 1, log: true, unit: 'ms', ticks: 7, scale: [[1, '1'], [10, '10'], [100, '100'], [1000, '1k']] },
    { kind: 'html', key: 'tap', at: [C, 74], w: 24 },
    // a piece of masking tape; IN beside its key, a little lower (user, 2026-12-10)
    { kind: 'html', key: 'tape', at: [C, 54], w: 44 },
    { kind: 'push', key: 'insert', label: 'IN (lit: delayed)', at: [C, 34], d: 9, colour: 'red' },
    { kind: 'text', at: [C + 9, 30], s: 'IN', size: 2.4 },
  ],
};

const STEPS = [1000, 100, 10, 1];
const step = (id: string, by: number, sign: string) =>
  `<button type="button" class="dly-step" data-ir-mod="${id}" data-ir-key="ms" data-ir-kind="step" data-ir-step="${by}" data-ir-min="1" data-ir-max="1000" title="${sign}${Math.abs(by)} ms" aria-label="${sign}${Math.abs(by)} ms">${by > 0 ? '▲' : '▼'}</button>`;

export function dly1k(id: string): InsertFace {
  return {
    id, label: 'DELAY', groups: [], panel: PANEL,
    html: (s: Record<string, Setting>) => {
      const ms = String(Math.round(+(s.ms ?? 100))).padStart(4, '0');
      return {
        digits: `<div class="dly-digits">${STEPS.map((by, i) => `<div class="dly-dig">${step(id, by, '+')}${dotName(ms[i], 1, 'dly-dm')}${step(id, -by, '−')}</div>`).join('')}</div>`,
        tap: `<button type="button" class="dly-tap" data-ir-mod="${id}" data-ir-key="ms" data-ir-kind="tap" data-ir-min="1" data-ir-max="1000" title="TAP: press twice, the time between is the delay">TAP</button>`,
      };
    },
  };
}
