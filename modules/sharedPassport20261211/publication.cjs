// This publication lives inside the existing asset's PublicConfig, never a new record store.
function passportHighlightSelection(rows, choices, story, approvedAt) {
 const ids=new Set(),out=[];
 for(const choice of choices||[]){
  const row=rows.find(r=>r.id===choice.recordId);
  if(!row||ids.has(row.id)||!/^\d{4}-\d{2}-\d{2}/.test(row.performed_at||'')||!Number.isFinite(Date.parse(row.performed_at)))throw Error('Choose an existing dated timeline entry.');
  if(!Array.isArray(choice.sensitivity))throw Error('Review the sensitivity of every selected highlight.');
  for(const kind of choice.sensitivity){if(({financials:story.showFinancials,location:story.showLocation,person:story.showOwnerName,attachment:story.showProof})[kind]!==true)throw Error('Remove sensitive details or enable their applicable permission before publishing.');}
  const title=String(choice.title||'').trim(),description=String(choice.description||'').trim();
  if(!title||title.length>200||description.length>2000)throw Error('Use a public title of 1–200 characters and a detail of up to 2,000 characters.');
  ids.add(row.id);out.push({recordId:row.id,title,description,sensitivity:[...new Set(choice.sensitivity)],shareProofCounts:choice.shareProofCounts===true&&story.showProof===true,approvedAt,publication:'owner_reviewed_highlight_v1'});
 }
 if(out.length>30)throw Error('Choose up to 30 highlights.');
 return out;
}
module.exports={passportHighlightSelection};
