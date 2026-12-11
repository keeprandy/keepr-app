const passport=JSON.parse(document.getElementById('passport-data').content.textContent);
const {JOBS,buildContext,formatBrief}=window.KeeprJobContext;
let current;
const el=id=>document.getElementById(id);
const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
function draw(){
 const params=new URLSearchParams(location.hash.slice(1));const job=Object.hasOwn(JOBS,params.get('job'))?params.get('job'):'history';
 const sub=params.get('subtask');const step=JOBS[job].steps.some(s=>s.id===sub)?sub:null;
 current=buildContext(passport,job,step);el('job-title').textContent=current.job.title;el('job-goal').textContent=current.job.ownerIntent;
 const tasks=el('subtasks');tasks.replaceChildren();for(const item of [{id:null,title:'Whole job'},...JOBS[job].steps]){const a=node('a',item.title);a.href='#job='+job+(item.id?'&subtask='+item.id:'');a.setAttribute('aria-current',item.id===step?'step':'false');tasks.append(a);}
 const known=el('known-context');known.replaceChildren();for(const [key,value]of Object.entries(current.known)){const block=node('div','');block.className='known-item';block.append(node('h4',({identity:'Exact asset identity',publicNarrative:'Recorded public narrative',approvedHero:'Approved public image',sharedRecords:'Shared records',sharedResources:'Shared resources'})[key]||key));block.append(node('p',key==='identity'?[value.name,value.year,value.make,value.model].filter(Boolean).join(' · '):typeof value==='string'?value:JSON.stringify(value)));known.append(block);}if(!known.children.length)known.append(node('p','No additional context is established for this subtask in the public view.'));
 el('missing-inputs').replaceChildren(...current.missing.map(v=>node('li',v)));if(!current.missing.length)el('missing-inputs').append(node('li','No additional inputs required for this limited reading task. This is not a completeness or verification claim.'));
 el('authority-text').textContent=current.authority.approval;el('context-json').textContent=JSON.stringify(current,null,2);
 const query='job='+job+(step?'&subtask='+step:'');el('scoped-api').href='/api/k/'+encodeURIComponent(passport.identity.kac_id)+'/context?'+query;
 const link=el('request-link');link.hidden=!current.next.destination;if(current.next.destination){link.href=current.next.destination;link.textContent='Open '+current.next.label.toLowerCase()+' ↗';}
 document.querySelectorAll('[data-job]').forEach(a=>a.setAttribute('aria-current',a.dataset.job===job?'true':'false'));
 el('brief-status').textContent='';
}
async function copy(text,status,message){try{await navigator.clipboard.writeText(text);el(status).textContent=message;}catch{el(status).textContent='Clipboard unavailable. Select the visible context to copy it.';}}
el('copy-link')?.addEventListener('click',()=>copy(passport.keeprLink,'tool-status','KeeprLink copied'));
el('copy-brief').addEventListener('click',()=>copy(formatBrief(current),'brief-status','Job brief copied. No request was sent.'));
el('copy-context').addEventListener('click',()=>copy(JSON.stringify(current,null,2),'brief-status','Scoped context copied. No request was sent.'));
el('show-code')?.addEventListener('click',()=>{el('keepr-code').hidden=!el('keepr-code').hidden;el('show-code').setAttribute('aria-expanded',String(!el('keepr-code').hidden));});
document.querySelectorAll('[data-job]').forEach(a=>a.addEventListener('click',()=>{el('handbook').scrollIntoView({behavior:'smooth',block:'start'});}));
window.addEventListener('hashchange',draw);draw();
