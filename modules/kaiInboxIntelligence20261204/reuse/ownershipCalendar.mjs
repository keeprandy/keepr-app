// Read-only calendar projection over existing Action scheduling helpers.
// Callers supply already-authorized Actions; this module grants no access.
export function scopeOwnershipCalendar(rows, { group = 'all', assetId = null } = {}) {
  const categories = { home:'home', vehicles:'garage', boats:'boat', others:'other' };
  if (group !== 'all' && !Object.hasOwn(categories, group)) throw new Error('Unknown asset group');
  return rows.filter(row => (group === 'all' || row.category === categories[group]) && (!assetId || row.assetId === assetId));
}

export function projectOwnershipCalendar(actions, { scheduledDueAt, estimatedDueAt, timeZone = 'America/Detroit' }) {
  const dayKey = value => {
    if (!value) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const date = new Date(`${value}T12:00:00Z`);
      return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value ? value : null;
    }
    const date = new Date(value);
    if (Number.isNaN(date.valueOf())) return null;
    const parts = new Intl.DateTimeFormat('en-US', { timeZone, year:'numeric',month:'2-digit',day:'2-digit' }).formatToParts(date);
    const part = key => parts.find(item => item.type === key).value;
    return `${part('year')}-${part('month')}-${part('day')}`;
  };
  const seen = new Set();
  return actions.filter(action => {
    if (!action?.id || seen.has(action.id) || ['completed','skipped','archived','deleted','cancelled'].includes(action.status)) return false;
    seen.add(action.id); return true;
  }).map(action => {
    const scheduled = scheduledDueAt(action);
    const estimated = scheduled ? null : estimatedDueAt(action);
    const day = dayKey(scheduled || estimated);
    return { id:action.id, assetId:action.asset_id, title:action.title || 'Untitled Action',
      assetLabel:action.assetLabel || 'Asset', category:action.category || 'other',
      day, timing:(scheduled || estimated) && !day ? 'Date needs review' : scheduled ? 'Scheduled' : estimated ? 'Estimated' : 'Unscheduled',
      source:action.source || 'Source not supplied' };
  }).sort((a,b) => (a.day || '9999').localeCompare(b.day || '9999') || String(a.id).localeCompare(String(b.id)));
}
