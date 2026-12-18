import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const c=JSON.parse(readFileSync(new URL('../campaigns/fracture.json',import.meta.url),'utf8'));
test('first three chapters are Iron Defiance, next begins Slime Adventure',()=>{assert.deepEqual(c.chapters.slice(0,4).map(x=>x.world),['iron-defiance','iron-defiance','iron-defiance','slime-adventure']);assert.deepEqual(c.chapters.map(x=>x.number),c.chapters.map((_,i)=>i+1));assert.equal(new Set(c.chapters.map(x=>x.id)).size,c.chapters.length);});
test('fracture connects chapter 3 and 4 by explicit events',()=>{const t=c.transitions[0];assert.equal(t.from,'ch03');assert.equal(t.to,'ch04');assert.equal(c.chapters[2].exitEvent,t.trigger);assert.equal(c.chapters[3].entryEvent,t.arrival);assert.equal(t.checkpoint,'required');});
test('identity persists, inventories remain isolated',()=>{const t=c.transitions[0];assert.ok(t.carry.includes('protagonistId'));assert.equal(t.inventoryPolicy,'isolated');assert.ok(!t.carry.includes('inventory'));});
test('the version is declared',()=>{assert.match(JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8')).version,/^\d+\.\d+\.\d+$/);});
