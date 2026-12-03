// Privileged public endpoints must observe the same historical boundary as RLS.
// Requires the Continuity migration. Any database/RPC failure fails closed.
export async function publicOwnershipBoundary(db, asset) {
  const { data, error } = await db.rpc('public_asset_ownership_boundary_v1', { p_asset_id: asset.id });
  if (error) {
    throw new Error('Ownership privacy boundary unavailable');
  }
  if (!data) return { transferred: false, cutoff: null, publicAllowed: true };
  const cutoff = new Date(data);
  if (!Number.isFinite(cutoff.getTime())) throw new Error('Invalid ownership privacy boundary');
  return { transferred: true, cutoff: cutoff.toISOString(), publicAllowed: asset.extra_metadata?.publicConfig?.story?.enabled === true };
}
