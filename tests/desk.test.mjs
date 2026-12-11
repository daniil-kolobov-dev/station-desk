import test from 'node:test';
import assert from 'node:assert/strict';
import {getFacts,typical} from '../js/site-data.js';
import {observationDraft} from '../bridge/write-window.js';
import {registerActions} from '../bridge/bridge-actions.js';
test('unmeasured station sample is not presented as measured data',()=>{assert.equal(getFacts().sample,true);assert.equal(typical({shift:'AM'}).reportCount,0);assert.equal(typical({shift:'overnight'}).ok,false);});
test('observation creates only a fixed-URL draft with numeric fields',()=>{const u=observationDraft({shift:'AM',miles:42.5,overrun:17});assert.equal(u.origin,'https://github.com');assert.match(u.searchParams.get('body'),/42\.5/);assert.throws(()=>observationDraft({shift:'AM',miles:42.5,overrun:1.5}));});
test('same-origin fallback disables partner mutations, not public reads',()=>{const o=[];registerActions({register:x=>o.push(x)});assert.equal(o.length,2);assert.ok(o.every(x=>x.effect==='read'));});
