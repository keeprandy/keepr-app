document.getElementById('copy-link')?.addEventListener('click',async e=>{
 const status=document.getElementById('copy-status');
 try{await navigator.clipboard.writeText(e.currentTarget.dataset.link);status.textContent='Link copied';}
 catch{status.textContent='Copy this link: '+e.currentTarget.dataset.link;}
});
document.getElementById('show-code')?.addEventListener('click',e=>{
 const panel=document.getElementById('keepr-code');panel.hidden=!panel.hidden;e.currentTarget.setAttribute('aria-expanded',String(!panel.hidden));
});
