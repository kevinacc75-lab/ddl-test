// r67.13 (Claude, 10 Dec 2026): source pins for Seto B-F2 (a card that left its zone stayed drawn) and dot RELAY-561 / C-F1 (match pace saved as the Watch pace).
// Behaviour itself is checked in a browser (ghost.cjs, pace.cjs in Handover). Self-checked, not independent.
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const src=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
test('the chain ring never carries the board zone key',()=>{const s=src('duel-polish.mjs');assert.ok(!/halo\.dataset\.slot\s*=/.test(s));assert.ok(!/n\.dataset\.slot\b/.test(s))});
test('the board redraw keeps the first (outer) element for each zone key',()=>{assert.match(src('app.mjs'),/if\(!live\.has\(k\)\)live\.set\(k,n\)/)});
test('the Matchup Room never drives the player\'s own pace control',()=>{assert.ok(!src('matchup-room.mjs').includes("$('#lab-pace')"))});
test('the Theatre keeps the player\'s pace before it switches to Watch',()=>{const s=src('theatre-ui.mjs');assert.ok(s.indexOf('saved??={preset')>0&&s.indexOf('saved??={preset')<s.indexOf("mode.value='watch'"))});
