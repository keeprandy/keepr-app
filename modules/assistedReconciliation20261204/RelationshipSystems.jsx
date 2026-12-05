exports.createRelationshipSystems = function createRelationshipSystems(React, model) {
  const Icon=({home=false})=><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{home?<><path d="m3 10 9-7 9 7M5 9v11h14V9"/><path d="M9 20v-7h6v7"/></>:<><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></>}</svg>;
  const styles=`
    .keepr-system-card,.keepr-system-card *{box-sizing:border-box}
    .keepr-system-card{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:14px;line-height:1.5;color:#172554;background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin:18px 0 0;min-width:0}
    .keepr-system-card h3{font:700 17px/25px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;margin:0;color:#111b44}
    .keepr-system-card p{margin:4px 0 0;color:#64748b;font-size:13px;line-height:20px}
    .keepr-system-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;margin-bottom:18px}
    .keepr-system-title{display:flex;align-items:center;gap:12px;min-width:0}
    .keepr-system-icon{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;flex:0 0 36px;background:#eff6ff;color:#2563eb;border-radius:11px}
    .keepr-system-card button{font:600 13px/20px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;cursor:pointer;color:#254577;transition:background .15s,border-color .15s;min-height:44px}
    .keepr-system-card button:focus-visible,.keepr-system-card summary:focus-visible{outline:3px solid #93c5fd;outline-offset:3px}
    .keepr-system-action{border:1px solid #dce3ed;border-radius:24px;padding:10px 16px;background:#fff;white-space:normal;text-align:center}
    .keepr-system-card button:disabled{opacity:.5;cursor:default}.keepr-system-card input[type=checkbox]{width:18px;height:18px;accent-color:#2563eb}.keepr-system-action:hover{background:#eff6ff;border-color:#bfdbfe}
    .keepr-system-group{border:1px solid #e6ebf2;border-radius:13px;overflow:hidden;margin-top:12px}
    .keepr-system-asset{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#f8fafc;border-bottom:1px solid #e6ebf2;font-size:14px;font-weight:700;color:#172554}
    .keepr-system-asset .keepr-system-icon{width:30px;height:30px;flex-basis:30px;background:#fff;border:1px solid #e2e8f0;border-radius:9px;color:#64748b}
    .keepr-system-card .keepr-system-asset button{background:none;border:0;padding:0;min-height:32px;display:flex;align-items:center;justify-content:space-between;width:100%;gap:12px;text-align:left;color:#172554;font-size:14px;font-weight:700}
    .keepr-system-list{list-style:none;padding:0;margin:0}
    .keepr-system-row{padding:0 14px;display:flex;align-items:center;gap:12px;min-height:58px}
    .keepr-system-row+.keepr-system-row{border-top:1px solid #eef2f6}
    .keepr-system-branch{width:12px;height:16px;border-left:1px solid #cbd5e1;border-bottom:1px solid #cbd5e1;border-radius:0 0 0 4px;flex:0 0 12px;margin:0 2px 10px 15px}
    .keepr-system-card .keepr-system-open{display:flex;align-items:center;justify-content:space-between;gap:12px;flex:1;width:100%;padding:10px 0;border:0;background:none;text-align:left;color:#172554;font-size:14px}
    .keepr-system-open:hover{color:#2563eb!important}
    .keepr-system-name{overflow-wrap:anywhere;min-width:0;font-weight:600}
    .keepr-system-state{display:inline-block;background:#f1f5f9;color:#52637a;border:1px solid #e6ebf2;font-size:11px;line-height:18px;border-radius:20px;padding:2px 9px;font-weight:500;white-space:nowrap}
    .keepr-system-chevron{font-size:20px;line-height:20px;color:#94a3b8;font-weight:400}
    .keepr-system-summary-row{padding:9px 14px;min-height:42px;font-size:13px}
    .keepr-system-empty{padding:14px}
    .keepr-system-card .keepr-system-footnote{font-size:12px;line-height:19px;color:#78869a;margin-top:16px;padding-top:14px;border-top:1px solid #eef2f6}
    .keepr-system-picker{margin-top:16px;padding-top:16px;border-top:1px solid #e6ebf2}
    .keepr-system-options{max-height:340px;overflow:auto;margin-top:12px;border:1px solid #e6ebf2;border-radius:12px}
    .keepr-system-options details+details{border-top:1px solid #e6ebf2}
    .keepr-system-options summary{padding:12px 14px;font-weight:600;cursor:pointer;background:#f8fafc;color:#334155}
    .keepr-system-options ul{display:flex;flex-wrap:wrap;gap:8px;padding:12px;margin:0;list-style:none}
    .keepr-system-options button{background:#fff;border:1px solid #dce3ed;border-radius:10px;padding:8px 12px;text-align:left}
    .keepr-system-options button:hover{background:#eff6ff;border-color:#bfdbfe}
    @media(max-width:600px){.keepr-system-card{padding:16px;border-radius:16px}.keepr-system-head{align-items:flex-start;gap:12px}.keepr-system-head>.keepr-system-action{width:100%}.keepr-system-row{gap:8px;padding:0 12px}.keepr-system-branch{margin-left:5px}.keepr-system-open{flex-wrap:wrap}.keepr-system-state{font-size:10px}.keepr-system-summary-row{padding:9px 12px}}
  `;
  return function RelationshipSystems({work, assignedSystems, assignedAssets, onOpenAsset, onOpenSystem, onManage, summary=false, loading=false, error='',client,providerIds=[],onSaved}) {
    const [adding,setAdding] = React.useState(false),[selection,setSelection]=React.useState(null),[chosen,setChosen]=React.useState([]),[saving,setSaving]=React.useState(false),[notice,setNotice]=React.useState('');
    async function enterSelection(){setNotice('');setSaving(true);try{const next=await model.loadSystemSelection(client,(work.assets||[]).map(a=>a.id),providerIds);next.rows=next.rows.map(r=>({...r,legacyLocked:assignedSystems.includes(r.id)&&!model.systemProviderIds(r).some(id=>providerIds.includes(id))}));setSelection(next);setChosen(next.rows.filter(r=>r.legacyLocked||model.systemProviderIds(r).some(id=>next.providerIds.includes(id))).map(r=>r.id));setAdding(false);}catch(e){setNotice(e.message);}finally{setSaving(false);}}
    async function saveSelection(){setSaving(true);setNotice('');try{const result=await model.saveSystemSelection(client,selection,chosen);await onSaved();if(result.failed.length){setNotice(`${result.saved.length} saved. ${result.failed.map(f=>f.name+': '+f.error).join(' ')} Reload selection before retrying.`);setSelection(null);}else{setSelection(null);setNotice('System relationships saved.');}}catch(e){setNotice(e.message);}finally{setSaving(false);}}
    React.useEffect(()=>{setSelection(null);setNotice('');},[providerIds.join('|')]);
    const groups = model.relationshipGroups(work,assignedSystems,assignedAssets);
    const linked = new Set(groups.flatMap(g=>g.systems.map(s=>s.id)));
    return <section className="keepr-system-card" aria-label={summary?'Relationship Asset and System context':'Assets and Systems'}>
      <style>{styles}</style>
      <div className="keepr-system-head"><div className="keepr-system-title"><span className="keepr-system-icon"><Icon/></span><div><h3>Assets &amp; Systems</h3><p>Where this company helps you.</p></div></div>
        {!summary&&!loading&&!error&&!selection&&<button className="keepr-system-action" disabled={saving||!providerIds.length} onClick={enterSelection}>Select Systems</button>}
        {!selection&&!loading&&!error&&(summary?<button className="keepr-system-action" onClick={onManage}>Manage Assets &amp; Systems</button>:<button className="keepr-system-action" aria-label={adding?'Hide available Systems':'Link another System'} aria-expanded={adding} onClick={()=>setAdding(!adding)}>{adding?'Hide available Systems':'+ Link another System'}</button>)}
      </div>
      {notice&&<p role="status" style={{padding:'10px 0'}}>{notice}</p>}
      {selection?<div><p>Check the Systems this company supports. Saving changes your private provider assignments.</p>{selection.rows.some(r=>r.legacyLocked)&&<p>Older links stay checked; open their System details to change them.</p>}<div className="keepr-system-options">{(work.assets||[]).map(asset=>{const rows=selection.rows.filter(s=>s.asset_id===asset.id);return rows.length?<details key={asset.id} open><summary>{asset.name}</summary><ul style={{display:'block'}}>{rows.map(system=><li key={system.id} style={{padding:'8px 0'}}><label style={{display:'flex',alignItems:'center',gap:12,minHeight:44,cursor:'pointer'}}><input type="checkbox" aria-label={asset.name+' > '+system.name} disabled={saving||system.legacyLocked} checked={chosen.includes(system.id)} onChange={()=>setChosen(old=>old.includes(system.id)?old.filter(id=>id!==system.id):[...old,system.id])}/>{system.name}</label></li>)}</ul></details>:null;})}</div><div style={{display:'flex',gap:10,marginTop:16}}><button className="keepr-system-action" disabled={saving} onClick={saveSelection}>{saving?'Saving…':'Save relationship'}</button><button className="keepr-system-action" disabled={saving} onClick={()=>{setSelection(null);setNotice('');}}>Cancel</button></div></div>:loading ? <p role="status">Loading relationship context…</p> : error ? <p role="alert">Could not load Assets and Systems. Reopen the company to try again.</p> : <>
        {groups.map(({asset,systems})=><div className="keepr-system-group" key={asset.id}>
          <div className="keepr-system-asset"><span className="keepr-system-icon"><Icon home/></span>{summary?<span>{asset.name}</span>:<button onClick={()=>onOpenAsset(asset)}>{asset.name}<span className="keepr-system-chevron" aria-hidden="true">›</span></button>}</div>
          {systems.length ? <ul className="keepr-system-list">{systems.map(system=><li key={system.id} className={'keepr-system-row'+(summary?' keepr-system-summary-row':'')}>
            <span className="keepr-system-branch" aria-hidden="true"/>
            {summary?<span className="keepr-system-name">{system.name}</span>:<button className="keepr-system-open" onClick={()=>onOpenSystem(asset,system)} aria-label={'Open '+asset.name+' > '+system.name+' System relationship'}><span className="keepr-system-name">{system.name}</span><span style={{display:'flex',gap:12,alignItems:'center',marginLeft:'auto'}}><span className="keepr-system-state">{system.relationship}</span><span className="keepr-system-chevron" aria-hidden="true">›</span></span></button>}
          </li>)}</ul>:<p className="keepr-system-empty">No specific System linked in these records.</p>}
        </div>)}
        {!groups.length&&<p>No Asset or System linked through assignments or recorded work.</p>}
        {!summary&&<>
          {adding&&<div className="keepr-system-picker"><p>Choose a System, then use its Keepr Pros controls to link this company.</p><div className="keepr-system-options">
            {(work.assets||[]).map(asset=>{const systems=(work.systems||[]).filter(s=>s.asset_id===asset.id&&!linked.has(s.id));return systems.length?<details key={asset.id} open={groups.some(g=>g.asset.id===asset.id)}><summary>{asset.name}</summary><ul>{systems.map(system=><li key={system.id}><button onClick={()=>onOpenSystem(asset,system)}>{system.name} <span aria-hidden="true">›</span></button></li>)}</ul></details>:null;})}
          </div></div>}
          <p className="keepr-system-footnote">System links do not grant company access or expand email monitoring.</p>
        </>}
      </>}
    </section>;
  };
};
