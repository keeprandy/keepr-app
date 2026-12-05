exports.createRelationshipSystems = function createRelationshipSystems(React, model) {
  return function RelationshipSystems({work, assignedSystems, assignedAssets, onOpenAsset, onOpenSystem, onManage, summary=false, loading=false, error=''}) {
    const [adding,setAdding] = React.useState(false);
    const groups = model.relationshipGroups(work,assignedSystems,assignedAssets);
    const linked = new Set(groups.flatMap(g=>g.systems.map(s=>s.id)));
    const button={border:'1px solid #DCE3ED',borderRadius:8,padding:'8px 12px',background:'#fff',color:'#1D4ED8',cursor:'pointer',textAlign:'left',font:'inherit'};
    return <section aria-label={summary?'Relationship Asset and System context':'Assets and Systems'} style={{background:'#fff',border:'1px solid #E2E8F0',borderRadius:12,padding:18,marginBottom:12,color:'#172554',fontSize:14}}>
      <h3 style={{fontSize:16,margin:'0 0 10px'}}>Assets &amp; Systems</h3>
      {loading ? <p role="status">Loading relationship context…</p> : error ? <p role="alert">Could not load Assets and Systems. Reopen the company to try again.</p> : <>
        {groups.map(({asset,systems})=><div key={asset.id} style={{marginBottom:12}}>
          {summary ? <strong>{asset.name}</strong> : <button style={button} onClick={()=>onOpenAsset(asset)}>{asset.name} →</button>}
          {systems.length ? <ul style={{paddingLeft:22,margin:'8px 0'}}>{systems.map(system=><li key={system.id} style={{margin:'8px 0'}}>
            {summary ? <span>{system.name}</span> : <button style={button} onClick={()=>onOpenSystem(asset,system)} aria-label={'Open '+asset.name+' > '+system.name+' System relationship'}>{system.name} →</button>}
            {!summary && <span style={{display:'block',color:'#64748B',marginTop:4}}>{system.relationship}</span>}
          </li>)}</ul> : <p style={{color:'#64748B',margin:'8px 0'}}>No specific System linked in these records.</p>}
        </div>)}
        {!groups.length && <p>No Asset or System linked through assignments or recorded work.</p>}
        {summary ? <button style={button} onClick={onManage}>Manage Assets &amp; Systems</button> : <>
          <button style={button} aria-expanded={adding} onClick={()=>setAdding(!adding)}>{adding?'Hide available Systems':'Link another System'}</button>
          {adding && <div><p>Choose a System, then use its existing Keepr Pros controls to link this company. Save in the System editor and return here.</p>
            {(work.assets||[]).map(asset=>{const systems=(work.systems||[]).filter(s=>s.asset_id===asset.id&&!linked.has(s.id));return systems.length ? <div key={asset.id} style={{marginTop:12}}><strong>{asset.name}</strong><ul style={{paddingLeft:22}}>{systems.map(system=><li key={system.id} style={{margin:'8px 0'}}><button style={button} onClick={()=>onOpenSystem(asset,system)}>{system.name} →</button></li>)}</ul></div>:null;})}
          </div>}
          <p style={{color:'#64748B',marginBottom:0}}>System links describe your relationship. They do not grant company access or expand email monitoring.</p>
        </>}
      </>}
    </section>;
  };
};
