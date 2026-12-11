'use strict';
const el=id=>document.getElementById(id);
const data=JSON.parse(el('passport-data').content.textContent);
async function copy(text,message,status='tool-status'){try{await navigator.clipboard.writeText(text);el(status).textContent=message;}catch{el(status).textContent='Copy was unavailable. Select and copy the link or brief below.';const box=document.createElement('textarea');box.readOnly=true;box.value=text;box.setAttribute('aria-label','Text to copy');el(status).after(box);box.focus();box.select();}}
el('copy-link')?.addEventListener('click',()=>copy(data.keeprLink,'KeeprLink copied.'));
el('share-link')?.addEventListener('click',async()=>{try{if(navigator.share){await navigator.share({title:document.title,url:data.keeprLink});el('tool-status').textContent='Sharing opened.';}else{el('tool-status').textContent='Share this KeeprLink: '+data.keeprLink;}}catch(error){if(error.name!=='AbortError')el('tool-status').textContent='Sharing is unavailable. KeeprLink: '+data.keeprLink;}});
el('copy-assistant')?.addEventListener('click',()=>copy(data.assistantText.replace('{{CONTEXT_URL}}',new URL(data.contextPath,location.origin).href),'Context and source links copied.'));
el('copy-context')?.addEventListener('click',()=>copy(JSON.stringify({...data.context,contextUrl:new URL(data.contextPath,location.origin).href},null,2),'Machine-readable context copied.'));
const code=el('keepr-code');
el('show-code')?.addEventListener('click',()=>{code.showModal();el('show-code').setAttribute('aria-expanded','true');});
el('close-code')?.addEventListener('click',()=>code.close());
code?.addEventListener('close',()=>el('show-code').setAttribute('aria-expanded','false'));
code?.addEventListener('click',e=>{if(e.target===code)code.close();});
el('copy-code-link')?.addEventListener('click',()=>copy(data.keeprLink,'KeeprLink copied.','code-status'));
const tabs=[...document.querySelectorAll('[role="tab"]')];
function select(tab,focus=false){for(const t of tabs){const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;el(t.getAttribute('aria-controls')).hidden=!active;}if(focus)tab.focus();}
for(const [i,tab]of tabs.entries()){tab.addEventListener('click',()=>{select(tab);history.replaceState(null,'','#'+tab.id.replace('-tab',''));});tab.addEventListener('keydown',e=>{let next;if(['ArrowLeft','ArrowRight'].includes(e.key))next=tabs[(i+(e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length];if(e.key==='Home')next=tabs[0];if(e.key==='End')next=tabs[tabs.length-1];if(next){e.preventDefault();select(next,true);history.replaceState(null,'','#'+next.id.replace('-tab',''));}});}
function fromHash(){if(tabs.length){const requested=el(location.hash.slice(1)+'-tab'),preferred=el((document.querySelector('[data-default-chapter]')?.dataset.defaultChapter||'record')+'-tab');select(tabs.includes(requested)?requested:tabs.includes(preferred)?preferred:tabs[0]);}}
window.addEventListener('hashchange',fromHash);fromHash();
const gallery=el('passport-gallery');
let galleryPhotos=data.gallery||[],photoIndex=0;
function showPhoto(index){photoIndex=(index+galleryPhotos.length)%galleryPhotos.length;const photo=galleryPhotos[photoIndex];el('gallery-image').src=photo.url;el('gallery-image').alt=data.name+' · photo '+(photoIndex+1);el('gallery-position').textContent=(photoIndex+1)+' of '+galleryPhotos.length;el('gallery-caption').textContent=data.name;el('previous-photo').hidden=galleryPhotos.length<2;el('next-photo').hidden=galleryPhotos.length<2;}
function openGallery(index,hero=false){galleryPhotos=data.gallery||[];if(hero&&!galleryPhotos.some(p=>p.url===data.hero))galleryPhotos=[{url:data.hero},...galleryPhotos];if(!galleryPhotos.length||!gallery)return;showPhoto(hero?Math.max(0,galleryPhotos.findIndex(p=>p.url===data.hero)):index);gallery.showModal();}
for(const button of document.querySelectorAll('[data-photo-index]'))button.addEventListener('click',()=>openGallery(Number(button.dataset.photoIndex)));
const heroButton=document.querySelector('[data-open-hero]');heroButton?.addEventListener('click',()=>openGallery(0,true));heroButton?.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openGallery(0,true);}});
el('close-gallery')?.addEventListener('click',()=>gallery.close());
el('previous-photo')?.addEventListener('click',()=>showPhoto(photoIndex-1));el('next-photo')?.addEventListener('click',()=>showPhoto(photoIndex+1));
gallery?.addEventListener('click',event=>{if(event.target===gallery)gallery.close();});
gallery?.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();showPhoto(photoIndex+(event.key==='ArrowLeft'?-1:1));}});

// Pass only the public Passport address; never owner context, tokens or session details.
if(data.aiPath){
 const passportUrl=new URL(data.aiPath,location.origin).href;
 const prompt='Use the shared context in this Keepr Passport: '+passportUrl+'\nFollow its shared AI context link for recorded systems and sources. Tell me what is documented and what is not shared. Distinguish the owner-provided Story from dated evidence. If you cannot open the link, ask me to paste the shared context.\n\nMy question: ';
 el('copy-ai-prompt')?.addEventListener('click',()=>copy(prompt,'AI prompt and Passport link copied. Paste into your assistant.','ai-handoff-status'));
 document.querySelectorAll('[data-ai-provider]').forEach(anchor=>{
  const provider=anchor.dataset.aiProvider;
  if(provider==='chatgpt')anchor.href='https://chatgpt.com/?q='+encodeURIComponent(prompt);
  anchor.addEventListener('click',()=>{copy(prompt,provider==='chatgpt'?'Passport link prepared for ChatGPT. If the prompt is empty, paste to continue.':'Prompt copied. Paste into '+(provider==='claude'?'Claude':'Gemini')+' to continue.','ai-handoff-status');});
 });
}
