# Reverb.WBSps.ca

The REVERB rack of the Ward-Beck XTM (the footer's PROCESSORS drop-up): reverbs and a delay as inserts on the
router's inputs. One rack of ten.

| Module | | On its face |
|---|---|---|
| **RBX30** ×4 | stereo spring reverb remote | DECAY TIME LEFT and RIGHT (2 … 4.5 s, Elma knobs), the red lamp between them (lit: in), MIX |
| **REMT** ×4 | plate reverb remote | LONG (4.5 s) and SHORT (1.8 s) keys with their lamps, the red lamp (in), MIX |
| **DLY-1K** ×2 | delay, 1 … 1000 ms | four red dot-matrix digits each with ▲ / ▼, the TIME knob, TAP (press twice: the time between), IN |

The DSP is in Ward-Beck-Plugin-Core `inserts/src/reverb.rs` and `delay.rs`: the same Rust in the browser
(WebAssembly) and in the Ward-Beck Audio Tap's racks.

| Folder | |
|---|---|
| `web/` | the faces (`RBX30.ts`, `REMT.ts`, `DLY1K.ts`), the rack (`index.ts`), `reverb.css`; mounted in the XTM as `Reverb.WBSps.ca/` |

© 2016 Tony Kuzub. Ward-Beck Systems is a trademark. Usage and permissions: 1@like.audio
