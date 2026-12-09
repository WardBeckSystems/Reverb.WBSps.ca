/*! Copyright (c) 2016 Tony Kuzub. All rights reserved. Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). Distribution and reuse, in part or in any form, is strictly frowned upon; usage and permissions: 1@like.audio */
/**
 * The REVERB rack (PROCESSORS; user, 2026-12-09: "a new rack of Processors"): reverbs and delays as inserts on the
 * router's inputs, their DSP in Ward-Beck-Plugin-Core/inserts (reverb.rs, delay.rs; the browser's WebAssembly and
 * the TAP's racks alike). One rack of ten: four RBX30 stereo springs, four REMT plates, two DLY-1K delays.
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';
import { RBX30 } from './RBX30';
import { REMT } from './REMT';
import { dly1k } from './DLY1K';

const at = (id: string, n: number) => (n === 1 ? id : `${id}.${n}`);
export const REVERB_FACES: InsertFace[] = [
  ...[1, 2, 3, 4].map((n) => ({ ...RBX30, id: at('RBX30', n) })),
  ...[1, 2, 3, 4].map((n) => ({ ...REMT, id: at('REMT', n) })),
  dly1k('DLY-1K'), dly1k('DLY-1K.2'),
];

export class ReverbView {
  constructor(private el: HTMLElement) {}
  build(): this {
    new InsertRack(this.el, REVERB_FACES).build();
    return this;
  }
}
