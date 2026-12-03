export function retainedDocumentTitle(row) {
  const title = row.title || row.file_name || 'Ownership document';
  return title.replace(/\.pdf$/i, '').replace(/_+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function retainedHeroAttachment(snapshot) {
  const photos = (snapshot.attachments || []).filter(row =>
    row.bucket && row.storage_path && (/^image\//.test(row.mime_type || '') || /\.(jpe?g|png|webp)$/i.test(row.storage_path)));
  const original = snapshot.original_asset || {};
  const placement = (snapshot.asset_placements || []).find(row => row.id === original.hero_placement_id);
  return photos.find(row => row.id === placement?.attachment_id) || photos[0] || null;
}
