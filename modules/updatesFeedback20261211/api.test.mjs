import test from 'node:test';
import assert from 'node:assert/strict';
import {deliveryHandler,unsubscribeHandler} from './server.mjs';

function response(){return{headers:{},statusCode:200,setHeader(k,v){this.headers[k.toLowerCase()]=v;return this;},status(code){this.statusCode=code;return this;},json(value){this.body=value;return this;},send(value){this.body=value;return this;},end(){return this;}};}
test('delivery rejects missing/incorrect scheduler authorization without touching the database',async()=>{
  const previous=process.env.CRON_SECRET;process.env.CRON_SECRET='local-test-secret';
  try{for(const authorization of ['', 'Bearer wrong','Bearer local-test-secret-long']){const res=response();await deliveryHandler({method:'GET',headers:{authorization}},res);assert.equal(res.statusCode,401);assert.equal(res.headers['cache-control'],'no-store');}}
  finally{if(previous===undefined)delete process.env.CRON_SECRET;else process.env.CRON_SECRET=previous;}
});
test('email delivery is off unless explicitly enabled',async()=>{
  const previous={cron:process.env.CRON_SECRET,enabled:process.env.KEEPR_PRODUCT_EMAIL_ENABLED};process.env.CRON_SECRET='local-test-secret';delete process.env.KEEPR_PRODUCT_EMAIL_ENABLED;
  try{const res=response();await deliveryHandler({method:'POST',headers:{authorization:'Bearer local-test-secret'}},res);assert.equal(res.statusCode,200);assert.deepEqual(res.body,{enabled:false});}
  finally{for(const [key,value]of [['CRON_SECRET',previous.cron],['KEEPR_PRODUCT_EMAIL_ENABLED',previous.enabled]]){if(value===undefined)delete process.env[key];else process.env[key]=value;}}
});
test('unsubscribe GET displays confirmation and never performs a write',async()=>{
  const token='a'.repeat(64),res=response();await unsubscribeHandler({method:'GET',query:{token}},res);
  assert.equal(res.statusCode,200);assert.match(res.body,/<form method="post">/);assert.match(res.body,/Unsubscribe from product updates/);assert.equal(res.headers['referrer-policy'],'no-referrer');assert.match(res.headers['content-security-policy'],/form-action 'self'/);
});
test('invalid unsubscribe tokens cannot inject markup or trigger a database call',async()=>{
  for(const token of ['<script>alert(1)</script>','a'.repeat(65),'','A'.repeat(64)]){const res=response();await unsubscribeHandler({method:'GET',query:{token}},res);assert.equal(res.statusCode,400);assert.ok(!res.body.includes('<script>'));}
});
test('unsupported HTTP methods are rejected',async()=>{
  for(const handler of [deliveryHandler,unsubscribeHandler]){const res=response();await handler({method:'DELETE',headers:{},query:{}},res);assert.equal(res.statusCode,405);assert.equal(res.headers.allow,'GET, POST');}
});
