# Test: REVERB rack

RBX30 springs, REMT plates, DLY-1K delays and the RMA-404 defects as inserts on router inputs.

## Automated

From the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a submodule):

```sh
node tools/module-test.mjs Reverb.WBSps.ca
```

It runs what [test/module-test.json](test/module-test.json) lists:

- links: every link in this repo's Markdown and HTML resolves, files tracked by git, `#anchors` on their headings
- browser: the XTM built and opened headless, EFFECTS → REVERB pressed: at least 10 modules; RBX30, REMT, DLY-1K, RMA-404 shown; no part spilling out of a module, no script error
- api (when the Tap answers on :8467, GET only): `/api/racks` answers 200 JSON with the listed keys

Exit 0: every part passed or was skipped. A failure says why under the summary table; the screenshot is in the scratch folder.

## By hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Open EFFECTS → REVERB. Pick a router input on a module's RECEIVER.
2. RBX30: turn DECAY TIME LEFT / RIGHT (2 … 4.5 s) and MIX; the red lamp is lit while it is in.
3. REMT: press LONG, then SHORT: the matching lamp lights and the tail changes.
4. DLY-1K: step the digits with ▲ / ▼ or turn TIME; press TAP twice: the time between becomes the delay. IN switches it in.
5. RMA-404: press NOISE, BUZZ, HUM, FLUTTER, CROSSTALK one by one: each lamp lights and the defect is heard; switch 60 / 50 Hz mains.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks every Markdown link on each push, pull request and weekly
(two at a time; a 429 counts as fine). Outside links from here: add `--external` to the command above.
