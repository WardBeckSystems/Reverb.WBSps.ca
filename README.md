# Reverb.WBSps.ca

The REVERB rack of the Ward-Beck XTM (the footer's PROCESSORS drop-up): reverbs and a delay as inserts on the
router's inputs. One rack of ten.

| Module | | On its face |
|---|---|---|
| **RBX30** ×2 | stereo spring reverb remote | DECAY TIME LEFT and RIGHT (2 … 4.5 s, Elma knobs), the red lamp between them (lit: in), MIX |
| **REMT** ×2 | plate reverb remote | LONG (4.5 s) and SHORT (1.8 s) keys with their lamps, the red lamp (in), MIX |
| **DLY-1K** ×2 | delay, 1 … 1000 ms | four red dot-matrix digits each with ▲ / ▼, the TIME knob, TAP (press twice: the time between), IN |
| **RMA-404** ×2 | the defective module | a key and lamp each: NOISE (−50 dBFS pink), BUZZ (−46), HUM (−40, 2nd + 3rd), FLUTTER (0.6 Hz wow + 7 Hz), CROSSTALK (−30 dB, rising with frequency); 60 / 50 Hz mains; IN; FAULT lamp |

The DSP is in Ward-Beck-Plugin-Core `inserts/src/reverb.rs` and `delay.rs`: the same Rust in the browser
(WebAssembly) and in the Ward-Beck Audio Tap's racks.

| Folder | |
|---|---|
| `web/` | the faces (`RBX30.ts`, `REMT.ts`, `DLY1K.ts`, `RMA404.ts`), the rack (`index.ts`), `reverb.css`; mounted in the XTM as `Reverb.WBSps.ca/` |

Test procedure and link check: [TEST.md](TEST.md).

© 2016 Tony Kuzub. Ward-Beck Systems is a trademark. Licensed under the Apache License 2.0; maintainer: i@like.audio
