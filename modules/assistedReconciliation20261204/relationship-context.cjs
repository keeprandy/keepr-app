// Projection only: a service record is evidence of work, not a provider assignment.
exports.relationshipGroups = function relationshipGroups(work, assignedSystemIds = [], assignedAssetIds = []) {
  const assigned = new Set(assignedSystemIds), assetLinks = new Set(assignedAssetIds);
  const references = [...(work.services || []), ...(work.actions || []), ...(work.plans || [])];
  for (const row of references) if (row.asset_id) assetLinks.add(row.asset_id);
  for (const system of work.systems || []) if (assigned.has(system.id)) assetLinks.add(system.asset_id);
  return (work.assets || []).filter(asset => assetLinks.has(asset.id)).map(asset => ({
    asset,
    systems: (work.systems || []).filter(system => system.asset_id === asset.id).flatMap(system => {
      const linked = assigned.has(system.id);
      const recorded = references.some(row => row.asset_id === asset.id && row.system_id === system.id);
      return linked || recorded ? [{...system, relationship: linked ? 'Provider assigned' : 'Referenced in work or history'}] : [];
    })
  }));
};
