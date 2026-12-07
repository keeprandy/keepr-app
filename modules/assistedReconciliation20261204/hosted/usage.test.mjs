import test from 'node:test';import assert from 'node:assert/strict';
import {readBudget,usageView} from './usage.mjs';
test('a check stops before its 101st Gmail read and retains usage',()=>{const saved={},use=readBudget(saved,0);for(let i=0;i<100;i++)use();assert.throws(use,/check_read_limit/);assert.equal(saved.usage.readAttempts,100);});
test('daily budget survives separate checks and resets at UTC midnight',()=>{const saved={usage:{day:'1970-01-01',readAttempts:999}},use=readBudget(saved,0);use();assert.throws(use,/daily_read_limit/);assert.throws(readBudget(saved,1),/daily_read_limit/);const next=readBudget(saved,86400000);next();assert.equal(saved.usage.readAttempts,1);assert.equal(usageView(saved.usage,86400000).day,'1970-01-02');});
