/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The REVERB rack (PROCESSORS; user, 2026-12-09: "a new rack of Processors"): reverbs and delays as inserts on the
 * router's inputs, their DSP in Ward-Beck-Plugin-Core/inserts (reverb.rs, delay.rs; the browser's WebAssembly and
 * the TAP's racks alike). One rack of ten: two RBX30 stereo springs, two REMT plates, two DLY-1K delays, two RMA-404 defective modules, two SONIC distortions.
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';
import { RBX30 } from './RBX30';
import { REMT } from './REMT';
import { dly1k } from './DLY1K';
import { RMA404 } from './RMA404';
import { SONIC } from '../../DIST.WBSps.ca/web/SONIC';
import { editTape, maskingTape, tapeStore } from '../../src/modules/masking-tape';

/** the modules' masking tapes (user, 2026-12-10: "masking tape on each of these"): written, coloured or drawn on */
const tapes = tapeStore('xtm.reverb');
/** a face with its tapes: every html part named tape… a piece, its own by module id */
const taped = (f: InsertFace): InsertFace => ({
  ...f,
  html: (s) => {
    const h = f.html?.(s) ?? {};
    for (const i of f.panel?.items ?? []) if (i.kind === 'html' && i.key.startsWith('tape')) h[i.key] = maskingTape(tapes, `${f.id}.${i.key}`, '', { cls: 'fx-tape' });
    return h;
  },
});

const at = (id: string, n: number) => (n === 1 ? id : `${id}.${n}`);
export const REVERB_FACES: InsertFace[] = ([
  ...[1, 2].map((n) => ({ ...RBX30, id: at('RBX30', n) })),
  ...[1, 2].map((n) => ({ ...REMT, id: at('REMT', n) })),
  dly1k('DLY-1K'), dly1k('DLY-1K.2'),
  { ...RMA404 }, { ...RMA404, id: 'RMA-404.2' },
  // SONIC, the distortion (DIST.WBSps.ca; user, 2026-12-09)
  { ...SONIC }, { ...SONIC, id: 'SONIC.2' },
] as InsertFace[]).map(taped);

export class ReverbView {
  constructor(private el: HTMLElement) {}
  build(): this {
    new InsertRack(this.el, REVERB_FACES, 'FX').build();
    this.el.addEventListener('click', (e) => {
      const tp = (e.target as HTMLElement).closest<HTMLElement>('.fx-tape[data-mtape]');
      if (tp) { e.stopPropagation(); editTape(tp, tapes, () => {}, 12); }
    }, true);
    return this;
  }
}
