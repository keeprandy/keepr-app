const {ACTIONS}=require('./projection.cjs');
function buildContext(p,action){
 if(action&&!Object.hasOwn(ACTIONS,action))throw Error('unknown_action');
 const selected=action?p.actions.find(a=>a.key===action):null;
 if(action&&!selected)throw Error('action_unavailable');
 return {contract:'keepr.passport.context.v3',asset:p.identity,keeprLink:p.keeprLink,viewer:p.viewer,purpose:p.purpose,
 scope:selected?{action:selected.key,label:selected.label}:{action:null,label:p.modeLabel+' · '+p.identity.name},
 known:{identity:p.identity,...(p.narrative?{publicStory:p.narrative}:{}),...(p.records.length?{sharedRecords:p.records}:{}),...(p.resources.length?{sharedResources:p.resources}:{}),...(p.gallery.length?{sharedPhotos:p.gallery}:{})},
 actions:selected?[selected]:p.actions,sources:p.sources,missing:p.gaps,
 authority:{access:'public read only',executionAuthorized:false,approval:'No approval to perform work or access private records is established by this context.'},instructions:p.contextRules};
}
function legacyPublicContext(c){return {contract:'keepr.passport.context.v3.compat',purpose:'llm_context',publicMode:c.purpose,keeprLink:c.keeprLink,viewer:c.viewer,projection:{...c.known,identity:c.asset,actions:c.actions,sources:c.sources,missing:c.missing},authority:c.authority,instructions:{access:'public_read_only',rules:c.instructions}};}
module.exports={buildContext,legacyPublicContext};
