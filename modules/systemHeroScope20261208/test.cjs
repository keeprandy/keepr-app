const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');
const source = fs.readFileSync(__dirname+'/modules/1629.js','utf8');
const callback = source.slice(source.indexOf('async (e = De) => {',source.indexOf('fs = ')), source.indexOf('\n      }, [a, ds, Ca, ge, ca, De, keeprSystemHeroId, keeprChildHeroScope])')+8);
function harness({systemId='pest',child=true,fail=false,denied=false,refreshFails=false}={}) {
  const calls=[], state=[],alerts=[];
  let query={};
  const db={from(table){calls.push(['table',table]);query={table};return this;},update(value){query.value=value;calls.push(['update',value]);return this;},eq(key,value){query[key]=value;return this;},select(){return this;},async single(){calls.push(['query',query]);return {data:denied?null:{id:query.id,hero_attachment_id:query.value.hero_attachment_id},error:fail?new Error('denied'):null};}};
  const context={a:'home',De:null,keeprSystemHeroId:systemId,keeprChildHeroScope:child,keeprHeroInFlight:{current:false},R:{supabase:db},_a:value=>state.push(value),keeprSetSystemHero:value=>state.push(value),p:{default:{emit:(...args)=>calls.push(['event',...args])}},ca:async()=>{if(refreshFails)throw Error('refresh');},f:{default:{alert:(...args)=>alerts.push(args)}},re:async()=>{calls.push(['showcaseConsent']);return true;},ds:async()=>{calls.push(['assetPlacement']);return {placement:{id:'placement'},attachment_id:'mouse'};},le:()=> 'placement',B:{setKacHero:async value=>calls.push(['assetHero',value])},Sa:value=>state.push(value),He:()=>{},Ca:false,ge:null};
  return {run:vm.runInNewContext('('+callback+')',context),calls,state,alerts,context};
}
test('System selection changes only the selected System; never adds Showcase or writes asset hero',async()=>{
 const h=harness();await h.run({_isPhoto:true,attachment_id:'mouse'});
 assert.deepEqual(h.calls.filter(c=>c[0]==='table'),[['table','systems']]);
 const q=h.calls.find(c=>c[0]==='query')[1];assert.equal(q.id,'pest');assert.equal(q.asset_id,'home');assert.equal(q.value.hero_attachment_id,'mouse');
 assert.equal(h.calls.some(c=>['assetHero','assetPlacement','showcaseConsent'].includes(c[0])),false);
 assert.equal(h.alerts.length,0);assert.equal(h.context.keeprHeroInFlight.current,false);
});
test('denied or unmatched System never falls through to asset save',async()=>{
 for(const opts of [{fail:true},{denied:true}]){const h=harness(opts);await h.run({_isPhoto:true,attachment_id:'mouse'});assert.equal(h.alerts.length,1);assert.equal(h.calls.some(c=>c[0]==='assetHero'),false);assert.equal(h.context.keeprHeroInFlight.current,false);}
});
test('service record scope cannot mutate parent hero',async()=>{const h=harness({systemId:null});await h.run({_isPhoto:true,attachment_id:'mouse'});assert.equal(h.calls.length,0);assert.equal(h.alerts.length,1);});
test('asset gallery retains existing consent and atomic asset save',async()=>{const h=harness({systemId:null,child:false});await h.run({_isPhoto:true,attachment_id:'mouse',is_showcase:false});assert.deepEqual(h.calls.filter(c=>['showcaseConsent','assetPlacement','assetHero'].includes(c[0])).map(c=>c[0]),['showcaseConsent','assetPlacement','assetHero']);assert.equal(h.alerts.length,0);});
test('inherited model images cannot be written as System attachment IDs',async()=>{const h=harness();await h.run({_isPhoto:true,attachment_id:'model',is_inherited_model_media:true});assert.equal(h.calls.length,0);assert.equal(h.alerts.length,1);});
test('refresh failure does not turn successful System save into an error',async()=>{const h=harness({refreshFails:true});await h.run({_isPhoto:true,attachment_id:'mouse'});assert.equal(h.alerts.length,0);assert.equal(h.context.keeprHeroInFlight.current,false);});
test('double-click makes one write',async()=>{const h=harness();await Promise.all([h.run({_isPhoto:true,attachment_id:'mouse'}),h.run({_isPhoto:true,attachment_id:'mouse'})]);assert.equal(h.calls.filter(c=>c[0]==='update').length,1);});
test('compiled modules parse and keep their Metro IDs',()=>{for(const id of [1629,806]){const s=fs.readFileSync(__dirname+`/modules/${id}.js`,'utf8');new vm.Script(s);assert.match(s,new RegExp('}, '+id+','));}});
