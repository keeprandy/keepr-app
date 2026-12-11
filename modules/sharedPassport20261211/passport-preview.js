'use strict';
const el=id=>document.getElementById(id);
const data=JSON.parse(el('passport-data').content.textContent);
async function copy(text,message,status='tool-status'){try{await navigator.clipboard.writeText(text);el(status).textContent=message;}catch{el(status).textContent='Copy was unavailable. Select and copy the link or brief below.';const box=document.createElement('textarea');box.readOnly=true;box.value=text;box.setAttribute('aria-label','Text to copy');el(status).after(box);box.focus();box.select();}}
el('copy-link')?.addEventListener('click',()=>copy(data.keeprLink,'KeeprLink copied.'));
el('copy-assistant')?.addEventListener('click',()=>copy(el('assistant-brief').innerText,'Context copied.'));
const code=el('keepr-code');
el('show-code')?.addEventListener('click',()=>{code.showModal();el('show-code').setAttribute('aria-expanded','true');});
el('close-code')?.addEventListener('click',()=>code.close());
code?.addEventListener('close',()=>el('show-code').setAttribute('aria-expanded','false'));
code?.addEventListener('click',e=>{if(e.target===code)code.close();});
el('copy-code-link')?.addEventListener('click',()=>copy(data.keeprLink,'KeeprLink copied.','code-status'));
const tabs=[el('record-tab'),el('actions-tab')].filter(Boolean);
function select(tab,focus=false){for(const t of tabs){const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;el(t.getAttribute('aria-controls')).hidden=!active;}if(focus)tab.focus();}
for(const [i,tab]of tabs.entries()){tab.addEventListener('click',()=>{select(tab);history.replaceState(null,'',tab===tabs[1]?'#actions':'#record');});tab.addEventListener('keydown',e=>{let next;if(['ArrowLeft','ArrowRight'].includes(e.key))next=tabs[(i+1)%tabs.length];if(e.key==='Home')next=tabs[0];if(e.key==='End')next=tabs[tabs.length-1];if(next){e.preventDefault();select(next,true);history.replaceState(null,'',next===tabs[1]?'#actions':'#record');}});}
function fromHash(){if(tabs.length)select(location.hash==='#actions'?tabs[1]:tabs[0]);}
window.addEventListener('hashchange',fromHash);fromHash();
